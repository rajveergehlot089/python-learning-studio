$ErrorActionPreference = "Stop"

$PyExe = "D:\New Drive E\wscube\python-learning-studio\.venv\Scripts\python.exe"
$BackendRoot = "D:\New Drive E\wscube\backend-development-studio"
$PythonRoot = "D:\New Drive E\wscube\python-learning-studio"

Write-Host "=== 1. Generating Hinglish Audio & Manifests for Backend LMS Classes 16-33 ===" -ForegroundColor Cyan
& $PyExe "$BackendRoot\scripts\audio\generate_lms_assets.py"

Write-Host "=== 2. Rendering Backend LMS Classes 16-33 (1080p MP4) ===" -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path "$BackendRoot\output\lms-classes" | Out-Null
New-Item -ItemType Directory -Force -Path "$BackendRoot\web\public\video\lms-classes" | Out-Null

Push-Location "$BackendRoot\video"
for ($i = 16; $i -le 33; $i++) {
    $cid = "lms-class-$i"
    $outMp4 = "..\output\lms-classes\$cid.mp4"
    Write-Host "Rendering $cid.mp4..." -ForegroundColor Yellow
    npx remotion render src/index.ts $cid $outMp4 --codec h264 --audio-codec aac
    Copy-Item -Force $outMp4 "..\web\public\video\lms-classes\$cid.mp4"
}
Pop-Location

Write-Host "=== 3. Generating Hinglish Audio & Manifests for Python Classes 2-4 Dec ===" -ForegroundColor Cyan
& $PyExe "$PythonRoot\scripts\audio\generate_foundation_assets.py"

Write-Host "=== 4. Rendering Python Classes 2-4 Dec (1080p MP4) ===" -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path "$PythonRoot\output\classes" | Out-Null
New-Item -ItemType Directory -Force -Path "$PythonRoot\web\public\video\classes" | Out-Null

Push-Location "$PythonRoot\video"
foreach ($cid in @("class-02-dec-2026", "class-03-dec-2026", "class-04-dec-2026")) {
    $outMp4 = "..\output\classes\$cid.mp4"
    Write-Host "Rendering $cid.mp4..." -ForegroundColor Yellow
    npx remotion render src/index.ts $cid $outMp4 --codec h264 --audio-codec aac
    Copy-Item -Force $outMp4 "..\web\public\video\classes\$cid.mp4"
}
Pop-Location

Write-Host "=== 5. Building & Deploying Backend Web App to Vercel ===" -ForegroundColor Cyan
Push-Location "$BackendRoot\web"
npm run build
vercel --prod --yes
Pop-Location

Write-Host "=== 6. Building & Deploying Python Web App to Vercel ===" -ForegroundColor Cyan
Push-Location "$PythonRoot\web"
npm run build
vercel --prod --yes
Pop-Location

Write-Host "=== 7. Pushing Both Repositories to GitHub ===" -ForegroundColor Cyan
Push-Location $BackendRoot
git add -A
git commit -m "Add LMS Backend Classes 16-33 notes and Hinglish videos"
git push
Pop-Location

Push-Location $PythonRoot
git add -A
git commit -m "Add Python Classes 2-4 Dec 2026 notes and Hinglish videos"
git push
Pop-Location

Write-Host "All remaining Backend (16-33) and Python (2-4 Dec) classes rendered, deployed, and pushed!" -ForegroundColor Green
