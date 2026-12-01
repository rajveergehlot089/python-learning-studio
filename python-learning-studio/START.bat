@echo off
title Python Learning Studio — Launcher
echo ============================================
echo   PYTHON LEARNING STUDIO
echo   WSB-215 Cohort-09 ^ Milestone 07
echo ============================================
echo.
echo [1] Start Interactive Website  (http://localhost:5173)
echo [2] Open Remotion Video Studio (http://localhost:3000)
echo [3] Regenerate Narration Audio
echo [4] Play Masterclass Video     (direct MP4)
echo [5] Exit
echo.
set /p choice="Enter choice (1-5): "

if "%choice%"=="1" (
    echo.
    echo Starting website...
    cd /d "%~dp0web"
    start "" http://localhost:5173
    npm run dev
) else if "%choice%"=="2" (
    echo.
    echo Starting Remotion Studio...
    cd /d "%~dp0video"
    start "" http://localhost:3000
    npm run dev
) else if "%choice%"=="3" (
    echo.
    echo Regenerating narration audio...
    cd /d "%~dp0"
    .venv\Scripts\python.exe scripts\audio\generate_assets.py
    pause
) else if "%choice%"=="4" (
    echo.
    echo Opening masterclass video...
    start "" "%~dp0output\python-masterclass-1080p.mp4"
) else (
    exit /b
)
