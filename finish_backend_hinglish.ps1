$ErrorActionPreference = "Stop"
$PyRoot = "d:\New Drive E\wscube\python-learning-studio"
$BeRoot = "d:\New Drive E\wscube\backend-development-studio"
$VenvPy = "$PyRoot\.venv\Scripts\python.exe"

Write-Host "=== 1. Finish Backend Hinglish Audio (reuses scene-01..04, generates 05..17 with retry) ==="
& $VenvPy "$BeRoot\scripts\audio\generate_hinglish_assets.py"

Write-Host "=== 2. Render Full 17-Scene Backend Hinglish 1080p MP4 ==="
Set-Location "$BeRoot\video"
npx remotion render src/index.ts MasterclassHinglish ../output/backend-masterclass-hinglish-1080p.mp4 --codec h264 --audio-codec aac
Copy-Item "$BeRoot\output\backend-masterclass-hinglish-1080p.mp4" "$BeRoot\web\public\video\backend-masterclass-hinglish-1080p.mp4" -Force

Write-Host "=== 3. Build & Deploy Backend Development Studio to Vercel ==="
Set-Location "$BeRoot\web"
npm run build
vercel --prod --yes

Write-Host "=== 4. Push Backend Repo to GitHub ==="
Set-Location "$BeRoot"
git add -A
git commit -m "feat: complete 17-scene Backend Hinglish masterclass video"
git push origin main

Write-Host "Done! Backend Hinglish Masterclass is rendered, deployed, and pushed."
