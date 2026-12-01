---
name: educational-motion-design
description: Motion graphics and visual storytelling standards for Remotion educational programming videos (1920x1080, 30fps, kinetic typography, code animations, data structure visualizers, and audio-synced pacing).
---

# Educational Motion Design Skill

## Visual System
- **Canvas:** 1920x1080, 30 FPS, 16:9.
- **Palette:** Deep editorial slate (`#0F172A` / `#111827`) paired with crisp code surfaces (`#1E293B`), warm amber (`#F59E0B`), electric cyan (`#38BDF8`), emerald (`#10B981`), and coral (`#F43F5E`) for errors/warnings.
- **Typography:** Clean sans-serif for headings/explanations (`Inter` / `Plus Jakarta Sans` / system sans fallback), monospace (`JetBrains Mono` / `Consolas` / `Courier New`) for all Python code and terminal output.

## Motion & Pacing Rules
1. **No Static Slides:** Every scene uses purposeful entrance springs, line-by-line code highlights, animated terminal output reveals, and data structure state transitions.
2. **Audio-Driven Timing:** Scene durations are calculated from measured `ffprobe` audio durations (`Math.ceil((audioDurationSec + 1.2) * 30)`). Narration never gets cut off.
3. **Readability First:** Code blocks use large font sizes (`24px–32px`), generous line-height (`1.55`), and focused callout badges.
4. **Captions Safe Zone:** Keep burned-in captions in the bottom center (`bottom: 42px`) with high-contrast semi-transparent pill background so they never overlap code or diagrams.
5. **Consistent Progress:** Include a subtle top chapter bar showing current scene number, title, and overall progress.
