from __future__ import annotations

import json
import re
import subprocess
from pathlib import Path

import pytest

ROOT_DIR = Path(__file__).resolve().parent.parent
OUTPUT_DIR = ROOT_DIR / "output"
CHAPTERS_DIR = OUTPUT_DIR / "chapters"
MASTER_MP4 = OUTPUT_DIR / "python-masterclass-1080p.mp4"
MASTER_SRT = OUTPUT_DIR / "python-masterclass.srt"
MASTER_VTT = OUTPUT_DIR / "python-masterclass.vtt"
MANIFEST_PATH = ROOT_DIR / "content" / "narration" / "timing-manifest.json"
FRAMES_DIR = ROOT_DIR / "reports" / "frames"

SRT_TIME_RE = re.compile(r"^\d{2}:\d{2}:\d{2},\d{3} --> \d{2}:\d{2}:\d{2},\d{3}$")
VTT_TIME_RE = re.compile(r"^\d{2}:\d{2}:\d{2}\.\d{3} --> \d{2}:\d{2}:\d{2}\.\d{3}$")


def _ffprobe_json(media_path: Path) -> dict:
    proc = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-print_format",
            "json",
            "-show_format",
            "-show_streams",
            str(media_path),
        ],
        capture_output=True,
        text=True,
        timeout=30,
    )
    assert proc.returncode == 0, f"ffprobe failed for {media_path}: {proc.stderr}"
    return json.loads(proc.stdout)


def _load_manifest_scenes() -> list[dict]:
    data = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    return data["scenes"]


def _parse_srt_ms(ts: str) -> int:
    hh, mm, rest = ts.split(":")
    ss, ms = rest.split(",")
    return ((int(hh) * 3600) + (int(mm) * 60) + int(ss)) * 1000 + int(ms)


def _parse_vtt_ms(ts: str) -> int:
    hh, mm, rest = ts.split(":")
    ss, ms = rest.split(".")
    return ((int(hh) * 3600) + (int(mm) * 60) + int(ss)) * 1000 + int(ms)


def test_master_mp4_integrity() -> None:
    assert MASTER_MP4.exists(), f"Missing master video: {MASTER_MP4}"
    info = _ffprobe_json(MASTER_MP4)

    streams = info.get("streams", [])
    video_streams = [s for s in streams if s.get("codec_type") == "video"]
    audio_streams = [s for s in streams if s.get("codec_type") == "audio"]

    assert len(video_streams) >= 1, "Master MP4 has no video stream"
    assert len(audio_streams) >= 1, "Master MP4 has no audio stream"

    v = video_streams[0]
    a = audio_streams[0]

    assert v.get("width") == 1920
    assert v.get("height") == 1080
    assert v.get("r_frame_rate") == "30/1"
    assert v.get("codec_name") == "h264"
    assert a.get("codec_name") == "aac"

    duration = float(info["format"]["duration"])
    assert duration >= 1640.0, f"Master duration {duration:.3f}s < 1640s"


@pytest.mark.parametrize("scene", _load_manifest_scenes(), ids=lambda s: s["id"])
def test_chapter_mp4_integrity(scene: dict) -> None:
    chapter_path = CHAPTERS_DIR / f"{scene['id']}.mp4"
    assert chapter_path.exists(), f"Missing chapter MP4: {chapter_path}"

    info = _ffprobe_json(chapter_path)
    streams = info.get("streams", [])
    video_streams = [s for s in streams if s.get("codec_type") == "video"]
    audio_streams = [s for s in streams if s.get("codec_type") == "audio"]

    assert len(video_streams) >= 1, f"{chapter_path.name} missing video stream"
    assert len(audio_streams) >= 1, f"{chapter_path.name} missing audio stream"

    v = video_streams[0]
    assert v.get("width") == 1920
    assert v.get("height") == 1080
    assert v.get("r_frame_rate") == "30/1"
    assert v.get("codec_name") == "h264"

    duration = float(info["format"]["duration"])
    expected_min = float(scene["durationSec"])
    assert duration >= expected_min, (
        f"{chapter_path.name} duration {duration:.3f}s < manifest durationSec {expected_min:.3f}s"
    )


def test_master_srt_valid() -> None:
    assert MASTER_SRT.exists(), f"Missing SRT: {MASTER_SRT}"
    raw = MASTER_SRT.read_text(encoding="utf-8").strip()
    assert raw, "SRT file is empty"

    blocks = re.split(r"\r?\n\r?\n", raw)
    assert len(blocks) >= 100, f"Unexpectedly few SRT cues: {len(blocks)}"

    prev_start_ms = -1
    for expected_idx, block in enumerate(blocks, start=1):
        lines = [line.strip() for line in block.splitlines() if line.strip()]
        assert len(lines) >= 3, f"Malformed SRT block #{expected_idx}: {block!r}"
        assert lines[0] == str(expected_idx), (
            f"Expected SRT cue number {expected_idx}, got {lines[0]!r}"
        )
        assert SRT_TIME_RE.match(lines[1]), f"Invalid SRT timestamp line: {lines[1]!r}"
        start_str, end_str = lines[1].split(" --> ")
        start_ms = _parse_srt_ms(start_str)
        end_ms = _parse_srt_ms(end_str)
        assert end_ms > start_ms, f"SRT cue #{expected_idx} end <= start: {lines[1]}"
        assert start_ms >= prev_start_ms, (
            f"SRT cue #{expected_idx} starts before previous cue: {start_ms} < {prev_start_ms}"
        )
        prev_start_ms = start_ms


def test_master_vtt_valid() -> None:
    assert MASTER_VTT.exists(), f"Missing VTT: {MASTER_VTT}"
    raw = MASTER_VTT.read_text(encoding="utf-8").strip()
    assert raw.startswith("WEBVTT"), "VTT file must start with WEBVTT header"

    blocks = re.split(r"\r?\n\r?\n", raw)
    cue_blocks = [b for b in blocks[1:] if b.strip()]
    assert len(cue_blocks) >= 100, f"Unexpectedly few VTT cues: {len(cue_blocks)}"

    prev_start_ms = -1
    for idx, block in enumerate(cue_blocks, start=1):
        lines = [line.strip() for line in block.splitlines() if line.strip()]
        # Cue may have optional numeric identifier line or start directly with timestamp
        if VTT_TIME_RE.match(lines[0]):
            ts_line = lines[0]
            text_lines = lines[1:]
        else:
            assert len(lines) >= 3, f"Malformed VTT block #{idx}: {block!r}"
            ts_line = lines[1]
            text_lines = lines[2:]
        assert VTT_TIME_RE.match(ts_line), f"Invalid VTT timestamp line: {ts_line!r}"
        assert len(text_lines) >= 1, f"Missing caption text in VTT cue #{idx}"
        start_str, end_str = ts_line.split(" --> ")
        start_ms = _parse_vtt_ms(start_str)
        end_ms = _parse_vtt_ms(end_str)
        assert end_ms > start_ms, f"VTT cue #{idx} end <= start: {ts_line}"
        assert start_ms >= prev_start_ms, (
            f"VTT cue #{idx} starts before previous cue: {start_ms} < {prev_start_ms}"
        )
        prev_start_ms = start_ms


@pytest.mark.parametrize(
    "scene_id",
    ["scene-01", "scene-04", "scene-11", "scene-14", "scene-15"],
)
def test_representative_frames_non_black(scene_id: str) -> None:
    FRAMES_DIR.mkdir(parents=True, exist_ok=True)
    chapter_path = CHAPTERS_DIR / f"{scene_id}.mp4"
    frame_path = FRAMES_DIR / f"{scene_id}.png"
    assert chapter_path.exists(), f"Missing chapter MP4: {chapter_path}"

    # Extract frame at 10s (representative mid-content frame)
    extract_proc = subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-ss",
            "10",
            "-i",
            str(chapter_path),
            "-frames:v",
            "1",
            "-update",
            "1",
            str(frame_path),
        ],
        capture_output=True,
        text=True,
        timeout=30,
    )
    assert extract_proc.returncode == 0, f"ffmpeg frame extract failed: {extract_proc.stderr}"
    assert frame_path.exists() and frame_path.stat().st_size > 10_000, (
        f"Frame {frame_path} is missing or too small"
    )

    # Decode frame to raw RGB24 and verify it is not black
    raw_proc = subprocess.run(
        [
            "ffmpeg",
            "-v",
            "error",
            "-i",
            str(frame_path),
            "-f",
            "rawvideo",
            "-pix_fmt",
            "rgb24",
            "-",
        ],
        capture_output=True,
        timeout=30,
    )
    assert raw_proc.returncode == 0, f"ffmpeg rawvideo decode failed: {raw_proc.stderr.decode(errors='ignore')}"
    pixels = raw_proc.stdout
    assert len(pixels) == 1920 * 1080 * 3

    # Sample every 97th byte for fast mean brightness check
    sample = pixels[::97]
    mean_val = sum(sample) / len(sample)
    max_val = max(sample)
    assert mean_val > 5.0 and max_val > 30, (
        f"Frame {frame_path.name} appears black/blank (mean={mean_val:.2f}, max={max_val})"
    )
