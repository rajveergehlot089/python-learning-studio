"""Audio & Voiceover Production Pipeline for Python Learning Studio.

Generates:
- 15 scene narration MP3s and SRTs via edge-tts (en-IN-PrabhatNeural, rate -4%)
- Original seamless 60s ambient background music (ambient-bgm.wav) & transition chime (chime.wav)
- Mixed MP3s (narration normalized to -16 LUFS + ducked BGM at -26 dB / volume=0.05)
- Exact ffprobe duration measurements & timing-manifest.json
- Master SRT, Master VTT, and complete Markdown course transcript
- Copies mixed MP3s to video/public/audio/ and output/narration/, and manifest to video/src/timing-manifest.json
"""

from __future__ import annotations

import asyncio
import json
import math
import re
import shutil
import struct
import subprocess
import wave
from pathlib import Path
from typing import Any

import edge_tts

ROOT = Path(__file__).resolve().parents[2]
SCENES_JSON = ROOT / "content" / "narration" / "scenes.json"
MANIFEST_JSON = ROOT / "content" / "narration" / "timing-manifest.json"

NARRATION_DIR = ROOT / "assets" / "audio" / "narration"
MUSIC_DIR = ROOT / "assets" / "audio" / "music"
SFX_DIR = ROOT / "assets" / "audio" / "sfx"
MIXED_DIR = ROOT / "assets" / "audio" / "mixed"

OUTPUT_DIR = ROOT / "output"
OUTPUT_NARRATION_DIR = OUTPUT_DIR / "narration"
VIDEO_AUDIO_DIR = ROOT / "video" / "public" / "audio"
VIDEO_MANIFEST_JSON = ROOT / "video" / "src" / "timing-manifest.json"

VOICE = "en-IN-PrabhatNeural"
RATE = "-4%"
FPS = 30
SCENE_PADDING_SEC = 1.2
SAMPLE_RATE = 44100


def ensure_dirs() -> None:
    """Create all required output directories."""
    for d in (
        NARRATION_DIR,
        MUSIC_DIR,
        SFX_DIR,
        MIXED_DIR,
        OUTPUT_DIR,
        OUTPUT_NARRATION_DIR,
        VIDEO_AUDIO_DIR,
        VIDEO_MANIFEST_JSON.parent,
    ):
        d.mkdir(parents=True, exist_ok=True)


def clean_for_tts(text: str) -> str:
    """Normalize tech acronyms, dunder methods, and operators for natural Edge TTS speech."""
    text = text.replace("**", "").replace("`", "")
    text = re.sub(r"__init__", "double underscore init", text)
    text = re.sub(r"\.json\b", " dot jay-son", text, flags=re.IGNORECASE)
    text = re.sub(r"\bJSON\b", "jay-son", text)
    text = re.sub(r"\bjson\b", "jay-son", text)
    text = re.sub(r"\bOOP\b", "O-O-P", text)
    text = re.sub(r"\bAPI\b", "A-P-I", text)
    text = re.sub(r"\bself\.([A-Za-z_][A-Za-z0-9_]*)\b", r"self dot \1", text)
    text = re.sub(r"\s=\s", " equals ", text)
    text = re.sub(r"\s\*\s", " times ", text)
    return text


async def synthesize_scene(
    scene_id: str,
    text: str,
    mp3_path: Path,
    srt_path: Path,
    max_attempts: int = 3,
) -> None:
    """Synthesize a single scene's narration MP3 and SRT via edge-tts."""
    text = clean_for_tts(text)
    last_err: Exception | None = None
    for attempt in range(1, max_attempts + 1):
        try:
            communicate = edge_tts.Communicate(
                text=text,
                voice=VOICE,
                rate=RATE,
                boundary="SentenceBoundary",
            )
            submaker = edge_tts.SubMaker()
            audio_chunks: list[bytes] = []

            async for chunk in communicate.stream():
                if chunk["type"] == "audio":
                    audio_chunks.append(chunk["data"])
                elif chunk["type"] in ("WordBoundary", "SentenceBoundary"):
                    submaker.feed(chunk)

            if not audio_chunks:
                raise RuntimeError(f"No audio chunks received for {scene_id}")

            mp3_path.write_bytes(b"".join(audio_chunks))
            srt_content = submaker.get_srt()
            srt_path.write_text(srt_content, encoding="utf-8")
            return
        except Exception as exc:  # noqa: BLE001
            last_err = exc
            if attempt < max_attempts:
                await asyncio.sleep(1.5 * attempt)

    raise RuntimeError(f"Failed to synthesize {scene_id} after {max_attempts} attempts: {last_err}")


def generate_ambient_bgm(out_path: Path, duration_sec: float = 60.0) -> None:
    """Generate a seamless 60s soft pad chord progression WAV using wave & math."""
    total_samples = int(duration_sec * SAMPLE_RATE)
    # Warm lo-fi/study chord progression: Cmaj7 -> Am9 -> Fmaj7 -> G6
    chords = [
        (130.81, 196.00, 246.94, 329.63),  # Cmaj7
        (110.00, 164.81, 246.94, 261.63),  # Am9
        (87.31, 130.81, 164.81, 220.00),   # Fmaj7
        (98.00, 146.83, 164.81, 246.94),   # G6
    ]
    chord_dur = duration_sec / len(chords)
    fade_sec = 2.5

    def chord_sample(freqs: tuple[float, ...], t: float, detune: float) -> float:
        val = 0.0
        for idx, f in enumerate(freqs):
            f_det = f + (detune if idx % 2 == 0 else -detune)
            # Soft fundamental + gentle 2nd harmonic
            val += 0.65 * math.sin(2.0 * math.pi * f_det * t)
            val += 0.14 * math.sin(2.0 * math.pi * (2.0 * f_det) * t)
        # Subtle slow breathing LFO
        lfo = 0.88 + 0.12 * math.sin(2.0 * math.pi * 0.125 * t)
        return (val / len(freqs)) * lfo * 0.28

    def render_at(t: float, detune: float) -> float:
        t_mod = t % duration_sec
        chord_idx = int(t_mod // chord_dur) % len(chords)
        next_idx = (chord_idx + 1) % len(chords)
        pos_in_chord = t_mod - chord_idx * chord_dur

        cur = chord_sample(chords[chord_idx], t, detune)
        if pos_in_chord >= chord_dur - fade_sec:
            alpha = (pos_in_chord - (chord_dur - fade_sec)) / fade_sec
            # Equal-power cosine crossfade
            w_cur = math.cos(alpha * math.pi * 0.5)
            w_nxt = math.sin(alpha * math.pi * 0.5)
            nxt = chord_sample(chords[next_idx], t, detune)
            return cur * w_cur + nxt * w_nxt
        return cur

    frames = bytearray()
    for i in range(total_samples):
        t = i / SAMPLE_RATE
        left = render_at(t, 0.32)
        right = render_at(t, -0.32)
        # Crossfade loop tail into head for click-free seamless looping
        if t < fade_sec:
            alpha = t / fade_sec
            w_head = math.sin(alpha * math.pi * 0.5)
            w_tail = math.cos(alpha * math.pi * 0.5)
            left = left * w_head + render_at(t + duration_sec, 0.32) * w_tail
            right = right * w_head + render_at(t + duration_sec, -0.32) * w_tail

        l_int = max(-32767, min(32767, int(left * 32767)))
        r_int = max(-32767, min(32767, int(right * 32767)))
        frames.extend(struct.pack("<hh", l_int, r_int))

    with wave.open(str(out_path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(bytes(frames))


def generate_chime_sfx(out_path: Path, duration_sec: float = 0.85) -> None:
    """Generate a subtle, warm two-note transition chime WAV."""
    total_samples = int(duration_sec * SAMPLE_RATE)
    frames = bytearray()

    for i in range(total_samples):
        t = i / SAMPLE_RATE
        sample = 0.0

        # Note 1: E5 (659.25 Hz) at t=0
        if t >= 0.0:
            env1 = min(1.0, t / 0.008) * math.exp(-5.5 * t)
            sample += env1 * (
                0.75 * math.sin(2.0 * math.pi * 659.25 * t)
                + 0.25 * math.sin(2.0 * math.pi * 1318.51 * t)
            )

        # Note 2: B5 (987.77 Hz) at t=0.09
        t2 = t - 0.09
        if t2 >= 0.0:
            env2 = min(1.0, t2 / 0.008) * math.exp(-5.0 * t2)
            sample += env2 * (
                0.70 * math.sin(2.0 * math.pi * 987.77 * t2)
                + 0.20 * math.sin(2.0 * math.pi * 1975.53 * t2)
            )

        # Smooth tail fade-out over last 40ms
        if t > duration_sec - 0.04:
            sample *= max(0.0, (duration_sec - t) / 0.04)

        val = max(-32767, min(32767, int(sample * 0.28 * 32767)))
        frames.extend(struct.pack("<hh", val, val))

    with wave.open(str(out_path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(bytes(frames))


def ffprobe_duration(media_path: Path) -> float:
    """Measure exact duration in seconds using ffprobe."""
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(media_path),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    return float(res.stdout.strip())


def mix_narration_and_bgm(
    narration_mp3: Path,
    bgm_wav: Path,
    mixed_mp3: Path,
) -> None:
    """Normalize narration (-16 LUFS) and mix with softly ducked looped BGM."""
    narr_dur = ffprobe_duration(narration_mp3)
    fade_out_start = max(0.0, narr_dur - 0.8)

    filter_complex = (
        f"[0:a]aresample={SAMPLE_RATE},loudnorm=I=-16:TP=-1.5:LRA=11[narr];"
        f"[1:a]aresample={SAMPLE_RATE},volume=0.05,"
        f"afade=t=in:st=0:d=0.6,"
        f"afade=t=out:st={fade_out_start:.3f}:d=0.8[bgm];"
        f"[narr][bgm]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[out]"
    )

    cmd = [
        "ffmpeg",
        "-y",
        "-i",
        str(narration_mp3),
        "-stream_loop",
        "-1",
        "-i",
        str(bgm_wav),
        "-filter_complex",
        filter_complex,
        "-map",
        "[out]",
        "-c:a",
        "libmp3lame",
        "-b:a",
        "192k",
        "-ar",
        str(SAMPLE_RATE),
        "-ac",
        "2",
        str(mixed_mp3),
    ]
    subprocess.run(cmd, capture_output=True, text=True, check=True)


def srt_ts_to_ms(ts: str) -> int:
    """Convert SRT timestamp HH:MM:SS,mmm to milliseconds."""
    hms, ms = ts.strip().replace(".", ",").split(",")
    h, m, s = (int(x) for x in hms.split(":"))
    return ((h * 3600 + m * 60 + s) * 1000) + int(ms)


def ms_to_srt_ts(ms: int) -> str:
    """Convert milliseconds to SRT timestamp HH:MM:SS,mmm."""
    h = ms // 3_600_000
    ms %= 3_600_000
    m = ms // 60_000
    ms %= 60_000
    s = ms // 1000
    rem = ms % 1000
    return f"{h:02d}:{m:02d}:{s:02d},{rem:03d}"


def ms_to_vtt_ts(ms: int) -> str:
    """Convert milliseconds to WebVTT timestamp HH:MM:SS.mmm."""
    return ms_to_srt_ts(ms).replace(",", ".")


def parse_srt(srt_path: Path) -> list[dict[str, Any]]:
    """Parse an SRT file into a list of {startMs, endMs, text} dictionaries."""
    raw = srt_path.read_text(encoding="utf-8").strip()
    if not raw:
        return []

    blocks = re.split(r"\r?\n\r?\n+", raw)
    captions: list[dict[str, Any]] = []
    for block in blocks:
        lines = [ln.strip() for ln in block.splitlines() if ln.strip()]
        if len(lines) < 2:
            continue
        # Handle optional numeric cue index on line 0
        ts_line_idx = 1 if "-->" in lines[1] else 0
        if "-->" not in lines[ts_line_idx]:
            continue
        start_str, end_str = [p.strip() for p in lines[ts_line_idx].split("-->")]
        text = " ".join(lines[ts_line_idx + 1 :]).strip()
        captions.append(
            {
                "startMs": srt_ts_to_ms(start_str),
                "endMs": srt_ts_to_ms(end_str),
                "text": text,
            }
        )
    return captions


def write_master_subtitles(
    manifest_scenes: list[dict[str, Any]],
    srt_out: Path,
    vtt_out: Path,
) -> None:
    """Write combined master SRT and VTT aligned to cumulative durationFrames / 30."""
    srt_lines: list[str] = []
    vtt_lines: list[str] = ["WEBVTT", ""]
    cue_num = 1

    for scene in manifest_scenes:
        offset_ms = round(scene["startSec"] * 1000)
        for cap in scene["captions"]:
            start_ms = offset_ms + cap["startMs"]
            end_ms = offset_ms + cap["endMs"]
            text = cap["text"]

            srt_lines.append(str(cue_num))
            srt_lines.append(f"{ms_to_srt_ts(start_ms)} --> {ms_to_srt_ts(end_ms)}")
            srt_lines.append(text)
            srt_lines.append("")

            vtt_lines.append(f"{ms_to_vtt_ts(start_ms)} --> {ms_to_vtt_ts(end_ms)}")
            vtt_lines.append(text)
            vtt_lines.append("")
            cue_num += 1

    srt_out.write_text("\n".join(srt_lines), encoding="utf-8")
    vtt_out.write_text("\n".join(vtt_lines), encoding="utf-8")


def write_course_transcript(
    course_title: str,
    scenes_raw: list[dict[str, Any]],
    manifest_scenes: list[dict[str, Any]],
    out_path: Path,
) -> None:
    """Write a complete, readable Markdown transcript for all 15 scenes."""
    total_sec = sum(s["durationSec"] for s in manifest_scenes)
    total_timeline_sec = sum(s["durationFrames"] for s in manifest_scenes) / FPS

    lines: list[str] = [
        f"# {course_title}",
        "",
        f"- **Voice:** `{VOICE}` (rate `{RATE}`)",
        f"- **Total Scenes:** {len(scenes_raw)}",
        f"- **Total Audio Runtime:** {total_sec:.2f}s ({total_sec / 60:.2f} min)",
        f"- **Total Video Timeline (with 1.2s scene padding):** {total_timeline_sec:.2f}s ({total_timeline_sec / 60:.2f} min)",
        "",
        "---",
        "",
    ]

    for raw, man in zip(scenes_raw, manifest_scenes):
        start_ts = ms_to_vtt_ts(round(man["startSec"] * 1000))
        lines.extend(
            [
                f"## Scene {man['number']:02d}: {man['title']}",
                f"*{raw.get('classRef', '')} | Start: `{start_ts}` | Audio Duration: `{man['durationSec']:.3f}s` | Frames: `{man['durationFrames']}`*",
                "",
                raw["narration"],
                "",
                "```python",
                raw["codeSnippet"],
                "```",
                "",
                "**Key Takeaways:**",
            ]
        )
        for tk in raw.get("keyTakeaways", []):
            lines.append(f"- {tk}")
        if raw.get("commonMistake"):
            lines.extend(["", f"**Common Mistake:** {raw['commonMistake']}"])
        lines.extend(["", "---", ""])

    out_path.write_text("\n".join(lines), encoding="utf-8")


async def async_main() -> None:
    ensure_dirs()
    data = json.loads(SCENES_JSON.read_text(encoding="utf-8"))
    scenes_raw: list[dict[str, Any]] = data["scenes"]

    print(f"Loaded {len(scenes_raw)} scenes from {SCENES_JSON.relative_to(ROOT)}")

    # 1. Generate ambient BGM & transition chime
    bgm_path = MUSIC_DIR / "ambient-bgm.wav"
    chime_path = SFX_DIR / "chime.wav"
    print("Generating ambient-bgm.wav (60s seamless pad) and chime.wav...")
    generate_ambient_bgm(bgm_path, duration_sec=60.0)
    generate_chime_sfx(chime_path, duration_sec=0.85)

    # 2. Synthesize narration + mix with BGM + measure durations
    manifest_scenes: list[dict[str, Any]] = []
    cumulative_frames = 0

    for scene in scenes_raw:
        sid = scene["id"]
        narr_mp3 = NARRATION_DIR / f"{sid}.mp3"
        narr_srt = NARRATION_DIR / f"{sid}.srt"
        mixed_mp3 = MIXED_DIR / f"{sid}.mp3"

        print(f"[{sid}] Synthesizing narration ({VOICE}, {RATE})...")
        await synthesize_scene(sid, scene["narration"], narr_mp3, narr_srt)

        print(f"[{sid}] Mixing narration (-16 LUFS) + ducked BGM (-26 dB)...")
        mix_narration_and_bgm(narr_mp3, bgm_path, mixed_mp3)

        dur_sec = round(ffprobe_duration(mixed_mp3), 3)
        dur_frames = math.ceil((dur_sec + SCENE_PADDING_SEC) * FPS)
        start_sec = round(cumulative_frames / FPS, 3)

        captions = parse_srt(narr_srt)

        manifest_scenes.append(
            {
                "id": sid,
                "number": scene["number"],
                "title": scene["title"],
                "audioFile": f"audio/{sid}.mp3",
                "srtFile": f"assets/audio/narration/{sid}.srt",
                "durationSec": dur_sec,
                "durationFrames": dur_frames,
                "startSec": start_sec,
                "startFrame": cumulative_frames,
                "captions": captions,
            }
        )
        cumulative_frames += dur_frames

        # Copy mixed MP3 to video/public/audio/ and output/narration/
        shutil.copy2(mixed_mp3, VIDEO_AUDIO_DIR / f"{sid}.mp3")
        shutil.copy2(mixed_mp3, OUTPUT_NARRATION_DIR / f"{sid}.mp3")
        print(f"[{sid}] Done -> duration={dur_sec:.3f}s, frames={dur_frames}, captions={len(captions)}")

    total_audio_sec = round(sum(s["durationSec"] for s in manifest_scenes), 3)
    manifest = {
        "courseTitle": data["courseTitle"],
        "fps": FPS,
        "totalScenes": len(manifest_scenes),
        "totalDurationSec": total_audio_sec,
        "totalFrames": cumulative_frames,
        "totalVideoSec": round(cumulative_frames / FPS, 3),
        "scenes": manifest_scenes,
    }

    MANIFEST_JSON.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    shutil.copy2(MANIFEST_JSON, VIDEO_MANIFEST_JSON)

    # 3. Master SRT, Master VTT, and Transcript
    write_master_subtitles(
        manifest_scenes,
        OUTPUT_DIR / "python-masterclass.srt",
        OUTPUT_DIR / "python-masterclass.vtt",
    )
    write_course_transcript(
        data["courseTitle"],
        scenes_raw,
        manifest_scenes,
        OUTPUT_DIR / "course-transcript.md",
    )

    print(
        f"\nAll {len(manifest_scenes)} scenes completed! "
        f"Total audio: {total_audio_sec:.3f}s | Total video frames: {cumulative_frames} ({cumulative_frames / FPS:.3f}s)"
    )


if __name__ == "__main__":
    asyncio.run(async_main())
