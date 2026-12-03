$ErrorActionPreference = "Stop"
$PyRoot = "d:\New Drive E\wscube\python-learning-studio"
$BeRoot = "d:\New Drive E\wscube\backend-development-studio"
$VenvPy = "$PyRoot\.venv\Scripts\python.exe"

Write-Host "=== 1. Python Hinglish Masterclass Audio & Video ==="
& $VenvPy "$PyRoot\scripts\audio\generate_hinglish_assets.py"
Set-Location "$PyRoot\video"
npx remotion render src/index.ts MasterclassHinglish ../output/python-masterclass-hinglish-1080p.mp4 --codec h264 --audio-codec aac

Write-Host "Optimizing Python Hinglish MP4 for Vercel (<100MB faststart)..."
ffmpeg -y -i "$PyRoot\output\python-masterclass-hinglish-1080p.mp4" -c:v libx264 -pix_fmt yuv420p -crf 24 -preset veryfast -c:a aac -b:a 96k -movflags +faststart "$PyRoot\web\public\video\python-masterclass-hinglish-1080p.mp4"

Write-Host "=== 2. Backend Hinglish Masterclass Audio & Video ==="
& $VenvPy "$BeRoot\scripts\audio\generate_hinglish_assets.py"
Set-Location "$BeRoot\video"
npx remotion render src/index.ts MasterclassHinglish ../output/backend-masterclass-hinglish-1080p.mp4 --codec h264 --audio-codec aac
Copy-Item "$BeRoot\output\backend-masterclass-hinglish-1080p.mp4" "$BeRoot\web\public\video\backend-masterclass-hinglish-1080p.mp4" -Force

Write-Host "=== 3. Build & Deploy Python Learning Studio ==="
Set-Location "$PyRoot\web"
npm run build
vercel --prod --yes

Write-Host "=== 4. Build & Deploy Backend Development Studio ==="
Set-Location "$BeRoot\web"
npm run build
vercel --prod --yes

Write-Host "=== 5. Push Both Repos to GitHub ==="
Set-Location "d:\New Drive E\wscube"
git add -A
git commit -m "feat: add playful Hinglish masterclass video option (hi-IN-MadhurNeural)"
git push origin main

Set-Location "$BeRoot"
git add -A
git commit -m "feat: add playful Hinglish masterclass video option (hi-IN-MadhurNeural)"
git push origin main

Write-Host "All Hinglish masterclass videos rendered, deployed to Vercel, and pushed to GitHub!"
