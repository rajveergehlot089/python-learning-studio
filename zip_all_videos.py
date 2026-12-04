"""Bundle all Python & Backend 1080p videos into WsCube-All-Videos.zip on Desktop."""

import zipfile
from pathlib import Path

desktop = Path.home() / "Desktop"
out_zip = desktop / "WsCube-All-Videos.zip"

sources = [
    ("Python-Videos/Masterclass", Path(r"d:\New Drive E\wscube\python-learning-studio\output\python-masterclass-1080p.mp4")),
    ("Python-Videos/Masterclass", Path(r"d:\New Drive E\wscube\python-learning-studio\output\python-masterclass-hinglish-1080p.mp4")),
    ("Python-Videos/Foundation-Classes-16-20-Nov", Path(r"d:\New Drive E\wscube\python-learning-studio\output\classes")),
    ("Python-Videos/Masterclass-Chapters", Path(r"d:\New Drive E\wscube\python-learning-studio\output\chapters")),
    ("Backend-Videos/Masterclass", Path(r"d:\New Drive E\wscube\backend-development-studio\output\backend-masterclass-1080p.mp4")),
    ("Backend-Videos/Masterclass", Path(r"d:\New Drive E\wscube\backend-development-studio\output\backend-masterclass-hinglish-1080p.mp4")),
    ("Backend-Videos/Module-Chapters", Path(r"d:\New Drive E\wscube\backend-development-studio\output\chapters")),
    ("Backend-Videos/LMS-Classes-01-15", Path(r"d:\New Drive E\wscube\backend-development-studio\output\lms-classes")),
]

count = 0
with zipfile.ZipFile(out_zip, "w", compression=zipfile.ZIP_STORED) as zf:
    for prefix, src in sources:
        if src.is_file():
            zf.write(src, f"{prefix}/{src.name}")
            count += 1
        elif src.is_dir():
            for f in sorted(src.glob("*.mp4")):
                zf.write(f, f"{prefix}/{f.name}")
                count += 1

print(f"Created {out_zip} with {count} videos ({out_zip.stat().st_size / (1024 * 1024):.2f} MB)")
