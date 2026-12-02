$ErrorActionPreference = "Stop"
$Root = "d:\New Drive E\wscube\python-learning-studio"

Write-Host "1. Generating Edge TTS audio + captions for Classes 16-20 Nov..."
& "$Root\.venv\Scripts\python.exe" "$Root\scripts\audio\generate_foundation_assets.py"

Write-Host "2. Rendering 5 separate 1080p MP4 videos with Remotion..."
Set-Location "$Root\video"
$ids = @("class-16-nov-2026", "class-17-nov-2026", "class-18-nov-2026", "class-19-nov-2026", "class-20-nov-2026")
foreach ($id in $ids) {
    Write-Host "Rendering $id.mp4..."
    npx remotion render src/index.ts $id "../output/classes/$id.mp4" --codec h264 --audio-codec aac
    Copy-Item "$Root\output\classes\$id.mp4" "$Root\web\public\video\classes\$id.mp4" -Force
}

Write-Host "3. Rebuilding web app..."
Set-Location "$Root\web"
npm run build

Write-Host "Done! All 5 separate class videos rendered and copied to web/public/video/classes/."
