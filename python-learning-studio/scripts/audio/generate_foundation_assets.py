"""Generate Edge TTS audio, mixed MP3s, SRT/VTT captions & manifest for Python classes.

Supports both legacy single-slide classes and multi-step beginner classes in
two languages: Hinglish (hi-IN-MadhurNeural) and Simple English (en-IN-NeerjaNeural).
"""

from __future__ import annotations

import asyncio
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts" / "audio"))

import generate_assets as ga  # noqa: E402

FOUNDATION_JSON = ROOT / "content" / "narration" / "foundation-classes.json"
VIDEO_FOUNDATION_JSON = ROOT / "video" / "src" / "foundation-classes.json"
WEB_FOUNDATION_JSON = ROOT / "web" / "src" / "data" / "foundation-classes.json"

VIDEO_MANIFEST_JSON = ROOT / "video" / "src" / "foundation-manifest.json"
OUTPUT_CLASSES_DIR = ROOT / "output" / "classes"
WEB_CLASSES_DIR = ROOT / "web" / "public" / "video" / "classes"
VIDEO_AUDIO_DIR = ROOT / "video" / "public" / "audio" / "foundation"

FPS = 30
SCENE_PADDING_SEC = 1.2

LANG_VOICES = {
    "hinglish": ("hi-IN-MadhurNeural", "-3%"),
    "english": ("en-IN-NeerjaNeural", "-4%"),
}


def concat_mp3s(parts: list[Path], out_mp3: Path) -> None:
    list_file = out_mp3.with_suffix(".concat.txt")
    list_file.write_text(
        "\n".join(f"file '{p.resolve().as_posix()}'" for p in parts),
        encoding="utf-8",
    )
    subprocess.run(
        ["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(list_file), "-c", "copy", str(out_mp3)],
        check=True,
        capture_output=True,
    )
    list_file.unlink(missing_ok=True)


async def build_multistep_lang(item: dict, lang: str, bgm_path: Path, force: bool) -> dict:
    cid = item["id"]
    comp_id = f"{cid}-{lang}"
    voice, rate = LANG_VOICES[lang]
    ga.VOICE = voice
    ga.RATE = rate

    mixed_mp3 = ga.MIXED_DIR / f"{comp_id}.mp3"
    pub_mp3 = VIDEO_AUDIO_DIR / f"{comp_id}.mp3"
    steps_meta_path = ga.NARRATION_DIR / f"{comp_id}.steps.json"
    captions_meta_path = ga.NARRATION_DIR / f"{comp_id}.captions.json"
    vtt_out = OUTPUT_CLASSES_DIR / f"{comp_id}.vtt"
    web_vtt_out = WEB_CLASSES_DIR / f"{comp_id}.vtt"

    if not force and mixed_mp3.exists() and steps_meta_path.exists() and captions_meta_path.exists():
        print(f"[{comp_id}] Reusing existing multi-step audio/captions.")
        steps_timing = json.loads(steps_meta_path.read_text(encoding="utf-8"))
        all_cues = json.loads(captions_meta_path.read_text(encoding="utf-8"))
        dur_sec = ga.ffprobe_duration(mixed_mp3)
        dur_frames = sum(s["durationFrames"] for s in steps_timing)
        pub_mp3.write_bytes(mixed_mp3.read_bytes())
        if vtt_out.exists():
            web_vtt_out.write_text(vtt_out.read_text(encoding="utf-8"), encoding="utf-8")
    else:
        step_mp3s: list[Path] = []
        steps_timing = []
        all_cues = []
        cursor_ms = 0
        cursor_frame = 0

        for idx, step in enumerate(item["steps"]):
            step_id = f"{comp_id}-step-{idx}"
            raw_mp3 = ga.NARRATION_DIR / f"{step_id}.mp3"
            raw_srt = ga.NARRATION_DIR / f"{step_id}.srt"
            narration_text = step.get("narrationEnglish" if lang == "english" else "narration", "")

            await ga.synthesize_scene(step_id, narration_text, raw_mp3, raw_srt)
            step_dur = ga.ffprobe_duration(raw_mp3)
            step_frames = max(30, int(round(step_dur * FPS)))

            for c in ga.parse_srt(raw_srt):
                all_cues.append({
                    "startMs": int(c["startMs"]) + cursor_ms,
                    "endMs": int(c["endMs"]) + cursor_ms,
                    "text": c["text"],
                })

            step_mp3s.append(raw_mp3)
            steps_timing.append({
                "title": step["title"],
                "badge": step["badge"],
                "explanation": step["explanation"],
                "code": step["code"],
                "output": step["output"],
                "narration": narration_text,
                "startFrame": cursor_frame,
                "durationFrames": step_frames,
            })
            cursor_ms += int(round(step_dur * 1000))
            cursor_frame += step_frames

        steps_timing[-1]["durationFrames"] += int(round(SCENE_PADDING_SEC * FPS))
        dur_frames = sum(s["durationFrames"] for s in steps_timing)

        combined_raw = ga.NARRATION_DIR / f"{comp_id}.mp3"
        concat_mp3s(step_mp3s, combined_raw)
        ga.mix_narration_and_bgm(combined_raw, bgm_path, mixed_mp3)
        pub_mp3.write_bytes(mixed_mp3.read_bytes())

        vtt_lines = ["WEBVTT", ""]
        for c in all_cues:
            vtt_lines.append(f"{ga.ms_to_vtt_ts(c['startMs'])} --> {ga.ms_to_vtt_ts(c['endMs'])}\n{c['text']}\n")
        vtt_text = "\n".join(vtt_lines)
        vtt_out.write_text(vtt_text, encoding="utf-8")
        web_vtt_out.write_text(vtt_text, encoding="utf-8")
        steps_meta_path.write_text(json.dumps(steps_timing, indent=2, ensure_ascii=False), encoding="utf-8")
        captions_meta_path.write_text(json.dumps(all_cues, indent=2, ensure_ascii=False), encoding="utf-8")

        dur_sec = ga.ffprobe_duration(mixed_mp3)
        print(f"[{comp_id}] Built {len(steps_timing)} steps -> {dur_sec:.2f}s ({dur_frames} frames)")

    return {
        "id": comp_id,
        "baseId": cid,
        "lang": lang,
        "number": item["number"],
        "title": item["title"],
        "audioFile": f"audio/foundation/{comp_id}.mp3",
        "audioDurationSec": round(dur_sec, 3),
        "durationFrames": dur_frames,
        "startFrame": 0,
        "captions": all_cues,
        "stepsTiming": steps_timing,
    }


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
        if item.get("steps"):
            for lang in ("hinglish", "english"):
                manifest_items.append(await build_multistep_lang(item, lang, bgm_path, force))
        else:
            cid = item["id"]
            ga.VOICE = "hi-IN-MadhurNeural"
            ga.RATE = "-3%"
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
                print(f"[{cid}] Reusing existing audio/captions.")

            dur_sec = ga.ffprobe_duration(mixed_mp3)
            dur_frames = int(round((dur_sec + SCENE_PADDING_SEC) * FPS))
            cues = ga.parse_srt(raw_srt)

            vtt_lines = ["WEBVTT", ""]
            for c in cues:
                vtt_lines.append(f"{ga.ms_to_vtt_ts(int(c['startMs']))} --> {ga.ms_to_vtt_ts(int(c['endMs']))}\n{c['text']}\n")
            vtt_text = "\n".join(vtt_lines)
            (OUTPUT_CLASSES_DIR / f"{cid}.vtt").write_text(vtt_text, encoding="utf-8")
            (WEB_CLASSES_DIR / f"{cid}.vtt").write_text(vtt_text, encoding="utf-8")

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

    manifest = {
        "courseTitle": data.get("collectionTitle", "Python Classes"),
        "fps": FPS,
        "totalClasses": len(manifest_items),
        "totalDurationSec": round(sum(s["audioDurationSec"] for s in manifest_items), 3),
        "totalFrames": sum(s["durationFrames"] for s in manifest_items),
        "classes": manifest_items,
    }
    VIDEO_MANIFEST_JSON.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print("Wrote:", VIDEO_MANIFEST_JSON)


if __name__ == "__main__":
    asyncio.run(run_all())
