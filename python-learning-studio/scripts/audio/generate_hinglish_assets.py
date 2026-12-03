"""Generate Hinglish (hi-IN-MadhurNeural) audio, mixed MP3s, VTT captions & manifest for Python Masterclass."""

from __future__ import annotations

import asyncio
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts" / "audio"))

import generate_assets as ga  # noqa: E402

# Override voice & rate for natural, expressive Hinglish teacher delivery
ga.VOICE = "hi-IN-MadhurNeural"
ga.RATE = "-2%"

BASE_SCENES_JSON = ROOT / "content" / "narration" / "scenes.json"
HINGLISH_SCENES_JSON = ROOT / "content" / "narration" / "scenes-hinglish.json"

VIDEO_SCENES_JSON = ROOT / "video" / "src" / "scenes-hinglish.json"
VIDEO_MANIFEST_JSON = ROOT / "video" / "src" / "timing-manifest-hinglish.json"
WEB_SCENES_JSON = ROOT / "web" / "src" / "data" / "scenes-hinglish.json"

VIDEO_AUDIO_DIR = ROOT / "video" / "public" / "audio" / "hinglish"
OUTPUT_DIR = ROOT / "output"
WEB_VIDEO_DIR = ROOT / "web" / "public" / "video"

FPS = 30
SCENE_PADDING_SEC = 1.2


async def run_all() -> None:
    ga.ensure_dirs()
    VIDEO_AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    WEB_VIDEO_DIR.mkdir(parents=True, exist_ok=True)

    base_data = json.loads(BASE_SCENES_JSON.read_text(encoding="utf-8"))
    hinglish_data = json.loads(HINGLISH_SCENES_JSON.read_text(encoding="utf-8"))

    # Merge Hinglish title & narration with existing codeSnippet, expectedOutput, keyTakeaways, commonMistake
    merged_scenes = []
    for base_s in base_data["scenes"]:
        h_match = next((h for h in hinglish_data["scenes"] if h["id"] == base_s["id"]), None)
        merged = dict(base_s)
        if h_match:
            merged["title"] = h_match["title"]
            merged["narration"] = h_match["narration"]
        merged_scenes.append(merged)

    merged_payload = {
        "courseTitle": hinglish_data["courseTitle"],
        "totalScenes": len(merged_scenes),
        "scenes": merged_scenes,
    }
    VIDEO_SCENES_JSON.write_text(json.dumps(merged_payload, indent=2, ensure_ascii=False), encoding="utf-8")
    WEB_SCENES_JSON.write_text(json.dumps(merged_payload, indent=2, ensure_ascii=False), encoding="utf-8")

    bgm_path = ga.MUSIC_DIR / "ambient-bgm.wav"
    if not bgm_path.exists():
        ga.generate_ambient_bgm(bgm_path, duration_sec=60.0)

    manifest_scenes = []
    vtt_blocks = ["WEBVTT\n"]
    srt_blocks = []
    cue_idx = 1
    current_frame = 0

    for scene in merged_scenes:
        sid = scene["id"]
        raw_mp3 = ga.NARRATION_DIR / f"{sid}-hinglish.mp3"
        raw_srt = ga.NARRATION_DIR / f"{sid}-hinglish.srt"
        mixed_mp3 = ga.MIXED_DIR / f"{sid}-hinglish.mp3"
        pub_mp3 = VIDEO_AUDIO_DIR / f"{sid}.mp3"

        print(f"[{sid}] Synthesizing Hinglish ({ga.VOICE})...")
        await ga.synthesize_scene(sid, scene["narration"], raw_mp3, raw_srt)

        print(f"[{sid}] Mixing narration + ducked BGM...")
        ga.mix_narration_and_bgm(raw_mp3, bgm_path, mixed_mp3)
        pub_mp3.write_bytes(mixed_mp3.read_bytes())

        dur_sec = ga.ffprobe_duration(mixed_mp3)
        dur_frames = int(round((dur_sec + SCENE_PADDING_SEC) * FPS))
        cues = ga.parse_srt(raw_srt)

        offset_ms = int(round((current_frame / FPS) * 1000))
        for c in cues:
            s_ms = int(c["startMs"]) + offset_ms
            e_ms = int(c["endMs"]) + offset_ms
            srt_blocks.append(f"{cue_idx}\n{ga.ms_to_srt_ts(s_ms)} --> {ga.ms_to_srt_ts(e_ms)}\n{c['text']}")
            vtt_blocks.append(f"{ga.ms_to_vtt_ts(s_ms)} --> {ga.ms_to_vtt_ts(e_ms)}\n{c['text']}")
            cue_idx += 1

        manifest_scenes.append({
            "id": sid,
            "number": scene["number"],
            "title": scene["title"],
            "audioFile": f"audio/hinglish/{sid}.mp3",
            "audioDurationSec": round(dur_sec, 3),
            "durationFrames": dur_frames,
            "startFrame": current_frame,
            "captions": cues,
        })
        current_frame += dur_frames
        print(f"[{sid}] Done -> duration={dur_sec:.2f}s, frames={dur_frames}")

    manifest = {
        "courseTitle": hinglish_data["courseTitle"],
        "fps": FPS,
        "totalScenes": len(manifest_scenes),
        "totalFrames": current_frame,
        "scenes": manifest_scenes,
    }
    VIDEO_MANIFEST_JSON.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")

    (OUTPUT_DIR / "python-masterclass-hinglish.srt").write_text("\n\n".join(srt_blocks) + "\n", encoding="utf-8")
    vtt_text = "\n\n".join(vtt_blocks) + "\n"
    (OUTPUT_DIR / "python-masterclass-hinglish.vtt").write_text(vtt_text, encoding="utf-8")
    (WEB_VIDEO_DIR / "python-masterclass-hinglish.vtt").write_text(vtt_text, encoding="utf-8")
    print(f"All {len(manifest_scenes)} Hinglish Python scenes done! Total frames: {current_frame}")


if __name__ == "__main__":
    asyncio.run(run_all())
