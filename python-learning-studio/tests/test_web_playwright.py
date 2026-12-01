from __future__ import annotations

import json
import os
import subprocess
import time
import urllib.request
from pathlib import Path

import pytest
from playwright.sync_api import Page, sync_playwright

ROOT_DIR = Path(__file__).resolve().parent.parent
WEB_DIR = ROOT_DIR / "web"
PREVIEW_URL = "http://127.0.0.1:4173"


def _npm_cmd() -> str:
    return "npm.cmd" if os.name == "nt" else "npm"


def _kill_process_tree(proc: subprocess.Popen) -> None:
    if proc.poll() is not None:
        return
    if os.name == "nt":
        subprocess.run(
            ["taskkill", "/F", "/T", "/PID", str(proc.pid)],
            capture_output=True,
            check=False,
        )
    else:
        proc.terminate()
        try:
            proc.wait(timeout=5)
        except subprocess.TimeoutExpired:
            proc.kill()


@pytest.fixture(scope="module")
def preview_server():
    build_proc = subprocess.run(
        [_npm_cmd(), "run", "build"],
        cwd=str(WEB_DIR),
        capture_output=True,
        text=True,
        timeout=120,
    )
    assert build_proc.returncode == 0, (
        f"npm run build failed:\nSTDOUT:\n{build_proc.stdout}\nSTDERR:\n{build_proc.stderr}"
    )

    server_proc = subprocess.Popen(
        [_npm_cmd(), "run", "preview", "--", "--host", "127.0.0.1", "--port", "4173", "--strictPort"],
        cwd=str(WEB_DIR),
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
    )

    try:
        deadline = time.time() + 20
        last_err: Exception | None = None
        while time.time() < deadline:
            if server_proc.poll() is not None:
                out, err = server_proc.communicate(timeout=2)
                raise RuntimeError(f"Preview server exited early:\n{out}\n{err}")
            try:
                with urllib.request.urlopen(PREVIEW_URL, timeout=2) as resp:
                    if resp.status == 200:
                        break
            except Exception as exc:
                last_err = exc
                time.sleep(0.4)
        else:
            raise RuntimeError(f"Preview server did not become ready at {PREVIEW_URL}: {last_err}")

        yield PREVIEW_URL
    finally:
        _kill_process_tree(server_proc)


def _nav_to(page: Page, label: str) -> None:
    page.locator("nav[aria-label='Main navigation'] button", has_text=label).click()


def test_desktop_end_to_end(preview_server: str) -> None:
    page_errors: list[str] = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()
        page.on("pageerror", lambda err: page_errors.append(str(err)))

        # 1. Home Overview
        page.goto(preview_server, wait_until="networkidle")
        assert page.locator("text=PYTHON LEARNING STUDIO").first.is_visible()

        # 2. Video Player & metadata
        _nav_to(page, "Video Player")
        video = page.locator("video")
        video.wait_for(state="visible", timeout=5000)
        src = video.get_attribute("src") or ""
        if not src and video.locator("source").count() > 0:
            src = video.locator("source").first.get_attribute("src") or ""
        assert "/video/python-masterclass-1080p.mp4" in src

        page.wait_for_function(
            """() => {
                const v = document.querySelector('video');
                return v && v.readyState >= 1 && Number.isFinite(v.duration) && v.duration > 1640;
            }""",
            timeout=15000,
        )

        # 3. Chapter View
        _nav_to(page, "Chapters")
        page.locator("h1, h2").first.wait_for(state="visible", timeout=5000)
        assert page.locator("text=Strings").first.is_visible()

        # 4. Interactive Python Playground (Pyodide if CDN reachable)
        _nav_to(page, "Playground")
        page.locator("button:has-text('Run Python')").wait_for(state="visible", timeout=5000)
        # Wait for worker either ready or error
        page.wait_for_function(
            """() => {
                const txt = document.body.innerText;
                return txt.includes('Pyodide Worker Ready') || txt.includes('Runtime Notice');
            }""",
            timeout=35000,
        )
        if page.locator("text=Pyodide Worker Ready").is_visible():
            cm_content = page.locator(".cm-content").first
            cm_content.click()
            page.keyboard.press("Control+A")
            page.keyboard.type("print(2 + 2)")
            page.locator("button:has-text('Run Python')").click()
            page.wait_for_function(
                """() => {
                    const pre = document.querySelector('pre');
                    return pre && pre.innerText.includes('4');
                }""",
                timeout=15000,
            )

        # 5. Visualizers (Strings, Sets, Product Manager, Rock-Paper-Scissors)
        _nav_to(page, "Visualizers")
        # Strings (default)
        page.locator("text=1. Strings").first.wait_for(state="visible", timeout=5000)
        page.locator("button[role='tab']", has_text="1. Strings").click()
        text_input = page.locator("input[type='text']").first
        text_input.fill("PYTHON")
        assert page.locator("text=P").first.is_visible()

        # Sets
        page.locator("button[role='tab']", has_text="5. Sets (Venn)").click()
        page.locator("svg[aria-label='Sets Venn Diagram']").wait_for(state="visible", timeout=5000)
        # Click intersection or union button if present
        op_btns = page.locator("button", has_text="Intersection")
        if op_btns.count() > 0:
            op_btns.first.click()

        # Product Manager
        page.locator("button[role='tab']", has_text="7. Product Manager").click()
        page.locator("input[placeholder='Product name']").fill("Monitor")
        page.locator("input[placeholder='Price (Rs.)']").fill("12000")
        page.locator("button", has_text="Add Product").click()
        assert page.locator("text=Monitor").first.is_visible()

        # Rock-Paper-Scissors
        page.locator("button[role='tab']", has_text="8. Rock-Paper-Scissors").click()
        page.get_by_role("button", name="🪨 Rock").click()
        page.locator("text=Round 1:").wait_for(state="visible", timeout=5000)

        # 6. Quiz Centre & localStorage persistence
        _nav_to(page, "Quiz Centre")
        page.locator("h1", has_text="Quiz & Practice Centre").wait_for(state="visible", timeout=5000)

        # Answer all questions in Chapter 1 quiz
        question_cards = page.locator("div.card.card-pad:has(pre)")
        count = question_cards.count()
        assert count >= 1
        for i in range(count):
            card = question_cards.nth(i)
            first_opt = card.locator("button").first
            if first_opt.is_enabled():
                first_opt.click()
                # Verify explanation block appears
                assert (
                    card.locator("text=Correct!").count() > 0
                    or card.locator("text=Explanation:").count() > 0
                )

        stored_raw = page.evaluate("() => localStorage.getItem('pls_progress_v1')")
        assert stored_raw is not None
        stored = json.loads(stored_raw)
        assert "chapter-1" in stored.get("quizScores", {})

        assert page_errors == [], f"Uncaught page errors: {page_errors}"
        browser.close()


def test_mobile_responsive_and_no_errors(preview_server: str) -> None:
    page_errors: list[str] = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 390, "height": 844})
        page = context.new_page()
        page.on("pageerror", lambda err: page_errors.append(str(err)))

        page.goto(preview_server, wait_until="networkidle")
        overflows: dict[str, int] = {}
        for label in ["Overview", "Video Player", "Chapters", "Playground", "Visualizers", "Quiz Centre"]:
            _nav_to(page, label)
            page.wait_for_timeout(200)
            overflow = page.evaluate(
                "() => document.documentElement.scrollWidth - window.innerWidth"
            )
            if overflow > 2:
                overflows[label] = overflow

        assert page_errors == [], f"Uncaught mobile page errors: {page_errors}"
        assert not overflows, f"Horizontal overflow on mobile (390x844): {overflows}"
        browser.close()
