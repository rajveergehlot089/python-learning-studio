# Installation & Environment Report

**Workspace:** `d:\New Drive E\wscube\python-learning-studio`  
**OS:** Windows  
**Date:** 2026-11-30  

## Pre-Installed System Tools Verified
| Tool | Version | Status |
|---|---|---|
| Node.js | `v24.17.0` | Verified |
| npm | `12.2.2` | Verified |
| Python | `3.11.9` | Verified |
| Git | `2.54.0.windows.1` | Verified |
| FFmpeg | `8.1.2-full_build-www.gyan.dev` | Verified |
| FFprobe | `8.1.2-full_build-www.gyan.dev` | Verified |

## Project-Local Python Virtual Environment (`.venv/`)
Created isolated virtual environment at `.venv/` with:
- `edge-tts==7.4.2` (voices verified: `en-IN-PrabhatNeural`, `en-IN-NeerjaNeural`, `en-IN-NeerjaExpressiveNeural`)
- `pytest==9.2.0`
- `playwright==1.65.2` + Chromium (`chromium-1255` & `chromium_headless_shell-1255`)

## Remotion Video Project (`video/`)
Scaffolded via `npx create-video@latest --yes --blank --no-tailwind video` with:
- `remotion` + `@remotion/cli`
- `@remotion/transitions`
- `@remotion/captions`
- `lucide-react`

## Official & Custom Antigravity Skills (`.agents/skills/`)
- **14 Official Remotion Skills** installed project-locally via `npx remotion skills add --yes`:
  `remotion-best-practices`, `remotion-captions`, `remotion-create`, `remotion-docs`, `remotion-elements`, `remotion-interactivity`, `remotion-license`, `remotion-maps`, `remotion-markup`, `remotion-multimedia`, `remotion-render`, `remotion-saas`, `remotion-studio`, `remotion-upgrade`.
- **3 Custom Project Skills** created:
  - `.agents/skills/python-teaching-design/SKILL.md`
  - `.agents/skills/educational-motion-design/SKILL.md`
  - `.agents/skills/educational-video-qa/SKILL.md`

## Interactive Website (`web/`)
Scaffolded via `npx create-vite@latest web -- --template react-ts` with:
- `react`, `react-dom`, `@vitejs/plugin-react`, `typescript`
- `framer-motion`, `lucide-react`
- `@uiw/react-codemirror`, `@codemirror/lang-python`, `@codemirror/theme-one-dark`
- Pyodide `v0.26.4` loaded in a dedicated Web Worker (`web/public/pyodide-worker.js`)
