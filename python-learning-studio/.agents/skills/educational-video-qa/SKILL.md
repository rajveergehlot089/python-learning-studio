---
name: educational-video-qa
description: Quality assurance checklist and verification procedures for narrated educational MP4 renders, SRT subtitles, audio mixing, and visual consistency.
---

# Educational Video QA Skill

## Verification Checklist
1. **Container & Stream Integrity (`ffprobe`):**
   - Format: MP4, Video Codec: H.264 (`h264`), Resolution: `1920x1080`, FPS: `30/1`.
   - Audio Codec: AAC (`aac`), Sample Rate: `44100` or `48000`, Channels: Stereo/Mono.
2. **Audio & Narration:**
   - Every chapter MP4 and the master MP4 has an audible audio stream.
   - Narration is normalized (`-16 LUFS` target) and clearly louder than background music (`-24 dB` ducked BGM).
   - Measured video duration >= measured audio duration (zero truncated speech).
3. **Subtitles & Captions:**
   - Burned-in captions are legible and positioned in the lower safe zone.
   - Master `.srt` file exists, has sequential numbering, valid timestamps, and matches chapter offsets.
4. **Visual Frame Inspection:**
   - Extract representative frames from start, middle, and end of scenes using `ffmpeg` to confirm no black/blank frames, overlapping text, or clipped code.
5. **Python Accuracy:**
   - Every Python example shown in the video has been executed in Python 3 and matches the displayed terminal output.
