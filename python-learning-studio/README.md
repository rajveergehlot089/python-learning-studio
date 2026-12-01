# Python Learning Studio

**Complete Python Data Structures & Built-in Modules Masterclass**  
*Source: WSB-215 Full Stack Development Cohort-09 — Milestone 07, Week 1 Module 13 (Classes 23–27 Nov 2026)*

## Project Structure
- `web/` — React + TypeScript + Vite interactive learning platform (Video Player, 5 Chapters, Pyodide WebAssembly Playground, 8 Concept Visualizers, Quizzes, `localStorage` Progress)
- `video/` — Remotion 1920x1080 30fps motion-graphics video project (15 animated scenes + Masterclass composition)
- `content/` — Structured course data (`course-data.json`), 15 verified Python examples (`examples/`), narration scripts & timing manifest (`narration/`)
- `scripts/audio/` — Edge-TTS voiceover, original ambient BGM, SFX, and FFmpeg mixing pipeline
- `assets/audio/` — Raw narration, BGM, SFX, and mixed per-scene MP3s
- `output/` — Final rendered `python-masterclass-1080p.mp4`, chapter MP4s (`chapters/`), `.srt`/`.vtt` subtitles, narration audio, and `course-transcript.md`
- `tests/` — Python, Playwright web e2e, and FFprobe/FFmpeg video QA suites
- `docs/` — Course outline, source coverage, installation report, and final QA report
- `.agents/skills/` — Official Remotion skills + custom teaching, motion-design, and video-QA skills

---

## Quick Commands (Windows PowerShell)

### 1. Start the Interactive Learning Website
```powershell
cd "d:\New Drive E\wscube\python-learning-studio\web"
npm install
npm run dev
```
Then open the printed `http://localhost:5173` URL in your browser.  
To build for production:
```powershell
npm run build
npm run preview
```

### 2. Open Remotion Studio (Video Preview)
```powershell
cd "d:\New Drive E\wscube\python-learning-studio\video"
npm install
npm run dev
```

### 3. Regenerate Voiceover Narration, BGM & Subtitles
```powershell
cd "d:\New Drive E\wscube\python-learning-studio"
.\.venv\Scripts\python.exe scripts\audio\generate_assets.py
```

### 4. Render Individual Chapter Videos & Masterclass MP4
```powershell
cd "d:\New Drive E\wscube\python-learning-studio\video"
# Render a single chapter (e.g., scene-01):
npx remotion render src/index.ts scene-01 ../output/chapters/scene-01.mp4 --concurrency=8 --codec=h264
```

### 5. Run Python, Website & Video QA Tests
```powershell
cd "d:\New Drive E\wscube\python-learning-studio"
.\.venv\Scripts\pytest.exe tests\
```
