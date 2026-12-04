"""Generate Edge TTS audio, mixed MP3s, SRT/VTT captions & manifest for separate 16-20 Nov class videos."""

from __future__ import annotations

import asyncio
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts" / "audio"))

import generate_assets as ga  # noqa: E402

# Use natural teacher-style Hinglish voice for newly added Python classes
ga.VOICE = "hi-IN-MadhurNeural"
ga.RATE = "-2%"

FOUNDATION_JSON = ROOT / "content" / "narration" / "foundation-classes.json"
VIDEO_FOUNDATION_JSON = ROOT / "video" / "src" / "foundation-classes.json"
WEB_FOUNDATION_JSON = ROOT / "web" / "src" / "data" / "foundation-classes.json"

VIDEO_MANIFEST_JSON = ROOT / "video" / "src" / "foundation-manifest.json"
OUTPUT_CLASSES_DIR = ROOT / "output" / "classes"
WEB_CLASSES_DIR = ROOT / "web" / "public" / "video" / "classes"
VIDEO_AUDIO_DIR = ROOT / "video" / "public" / "audio" / "foundation"

FPS = 30
SCENE_PADDING_SEC = 1.2


async def run_all() -> None:
    ga.ensure_dirs()
    OUTPUT_CLASSES_DIR.mkdir(parents=True, exist_ok=True)
    WEB_CLASSES_DIR.mkdir(parents=True, exist_ok=True)
    VIDEO_AUDIO_DIR.mkdir(parents=True, exist_ok=True)

    data = json.loads(FOUNDATION_JSON.read_text(encoding="utf-8"))
    VIDEO_FOUNDATION_JSON.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    WEB_FOUNDATION_JSON.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")

    bgm_path = ga.MUSIC_DIR / "ambient-bgm.wav"
    if not bgm_path.exists():
        ga.generate_ambient_bgm(bgm_path, duration_sec=60.0)

    force = "--force" in sys.argv
    manifest_items = []
    for item in data["classes"]:
        cid = item["id"]
        raw_mp3 = ga.NARRATION_DIR / f"{cid}.mp3"
        raw_srt = ga.NARRATION_DIR / f"{cid}.srt"
        mixed_mp3 = ga.MIXED_DIR / f"{cid}.mp3"
        pub_mp3 = VIDEO_AUDIO_DIR / f"{cid}.mp3"

        if force or not (mixed_mp3.exists() and raw_srt.exists()):
            print(f"[{cid}] Synthesizing narration...")
            await ga.synthesize_scene(cid, item["narration"], raw_mp3, raw_srt)

            print(f"[{cid}] Mixing narration + ducked BGM...")
            ga.mix_narration_and_bgm(raw_mp3, bgm_path, mixed_mp3)
            pub_mp3.write_bytes(mixed_mp3.read_bytes())
        else:
            print(f"[{cid}] Reusing existing audio/captions (pass --force to regenerate).")

        dur_sec = ga.ffprobe_duration(mixed_mp3)
        dur_frames = int(round((dur_sec + SCENE_PADDING_SEC) * FPS))
        cues = ga.parse_srt(raw_srt)

        srt_out = OUTPUT_CLASSES_DIR / f"{cid}.srt"
        vtt_out = OUTPUT_CLASSES_DIR / f"{cid}.vtt"
        web_vtt_out = WEB_CLASSES_DIR / f"{cid}.vtt"

        srt_lines = []
        vtt_lines = ["WEBVTT", ""]
        for idx, c in enumerate(cues, start=1):
            s_ms = int(c["startMs"])
            e_ms = int(c["endMs"])
            srt_lines.append(f"{idx}\n{ga.ms_to_srt_ts(s_ms)} --> {ga.ms_to_srt_ts(e_ms)}\n{c['text']}\n")
            vtt_lines.append(f"{ga.ms_to_vtt_ts(s_ms)} --> {ga.ms_to_vtt_ts(e_ms)}\n{c['text']}\n")

        srt_out.write_text("\n".join(srt_lines), encoding="utf-8")
        vtt_text = "\n".join(vtt_lines)
        vtt_out.write_text(vtt_text, encoding="utf-8")
        web_vtt_out.write_text(vtt_text, encoding="utf-8")

        manifest_items.append({
            "id": cid,
            "number": item["number"],
            "title": item["title"],
            "audioFile": f"audio/foundation/{cid}.mp3",
            "audioDurationSec": round(dur_sec, 3),
            "durationFrames": dur_frames,
            "startFrame": 0,
            "captions": cues,
        })
        print(f"[{cid}] Done -> duration={dur_sec:.2f}s, frames={dur_frames}, captions={len(cues)}")

    manifest = {
        "collectionTitle": data["collectionTitle"],
        "fps": FPS,
        "classes": manifest_items,
    }
    VIDEO_MANIFEST_JSON.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print("Wrote:", VIDEO_MANIFEST_JSON)


if __name__ == "__main__":
    asyncio.run(run_all())
