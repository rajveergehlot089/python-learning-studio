$ErrorActionPreference = "Stop"

$PyExe = "D:\New Drive E\wscube\python-learning-studio\.venv\Scripts\python.exe"
$BackendRoot = "D:\New Drive E\wscube\backend-development-studio"
$PythonRoot = "D:\New Drive E\wscube\python-learning-studio"

Write-Host "=== 1. Generating Multi-Language Hinglish + Simple English Audio & Manifests (Backend) ===" -ForegroundColor Cyan
& $PyExe "$BackendRoot\scripts\audio\generate_lms_assets.py"
if ($LASTEXITCODE -ne 0) { throw "Backend audio generation failed with exit code $LASTEXITCODE" }

Write-Host "=== 2. Rendering All Backend LMS Classes 1-50 (Hinglish + Simple English 1080p MP4) ===" -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path "$BackendRoot\output\lms-classes" | Out-Null
New-Item -ItemType Directory -Force -Path "$BackendRoot\web\public\video\lms-classes" | Out-Null

$lmsManifest = Get-Content "$BackendRoot\video\src\lms-manifest.json" -Raw | ConvertFrom-Json
Push-Location "$BackendRoot\video"
foreach ($scene in $lmsManifest.scenes) {
    if ($scene.number -ge 1) {
        $cid = $scene.id
        $outMp4 = "..\output\lms-classes\$cid.mp4"
        $webMp4 = "..\web\public\video\lms-classes\$cid.mp4"
        if (-not (Test-Path $webMp4)) {
            Write-Host "Rendering $cid.mp4..." -ForegroundColor Yellow
            npx remotion render src/index.ts $cid $outMp4 --codec h264 --audio-codec aac
            Copy-Item -Force $outMp4 $webMp4
        } else {
            Write-Host "Skipping $cid.mp4 (already rendered)." -ForegroundColor DarkGray
        }
    }
}
Pop-Location

Write-Host "=== 3. Generating Multi-Language Hinglish + Simple English Audio & Manifests (Python) ===" -ForegroundColor Cyan
& $PyExe "$PythonRoot\scripts\audio\generate_foundation_assets.py"
if ($LASTEXITCODE -ne 0) { throw "Python audio generation failed with exit code $LASTEXITCODE" }

Write-Host "=== 4. Rendering Python Classes 2-4 Dec (1080p MP4) ===" -ForegroundColor Cyan
New-Item -ItemType Directory -Force -Path "$PythonRoot\output\classes" | Out-Null
New-Item -ItemType Directory -Force -Path "$PythonRoot\web\public\video\classes" | Out-Null

$pyManifest = Get-Content "$PythonRoot\video\src\foundation-manifest.json" -Raw | ConvertFrom-Json
Push-Location "$PythonRoot\video"
foreach ($cls in $pyManifest.classes) {
    if ($cls.number -ge 1) {
        $cid = $cls.id
        $outMp4 = "..\output\classes\$cid.mp4"
        $webMp4 = "..\web\public\video\classes\$cid.mp4"
        if (-not (Test-Path $webMp4)) {
            Write-Host "Rendering $cid.mp4..." -ForegroundColor Yellow
            npx remotion render src/index.ts $cid $outMp4 --codec h264 --audio-codec aac
            Copy-Item -Force $outMp4 $webMp4
        } else {
            Write-Host "Skipping $cid.mp4 (already rendered)." -ForegroundColor DarkGray
        }
    }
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
git commit -m "Add LMS Backend Classes 1-50 notes and Hinglish + English videos"
git push
Pop-Location

Push-Location $PythonRoot
git add -A
git commit -m "Add beginner multi-step & multi-language videos for Dec 2-4 classes"
git push
Pop-Location

Write-Host "All beginner multi-language videos rendered, deployed, and pushed!" -ForegroundColor Green
