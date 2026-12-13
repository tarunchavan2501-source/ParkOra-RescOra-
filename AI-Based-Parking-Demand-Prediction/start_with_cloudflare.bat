@echo off
title ParkWise - Cloudflare Tunnel Launcher
echo ========================================================
echo     PARKWISE SIH - STARTING SERVERS + CLOUDFLARE
echo ========================================================
echo.
echo [1/3] Starting FastAPI Backend (Port 8000)...
start "ParkWise Backend (FastAPI)" cmd /k "cd /d "%~dp0" && python -m uvicorn src.backend.main:app --port 8000 --reload"

echo [2/3] Starting Vite React Frontend (Port 5173)...
start "ParkWise Frontend (Vite)" cmd /k "cd /d "%~dp0" && npm run dev -- --port 5173 --host"

echo.
echo Waiting 4 seconds for servers to initialize...
timeout /t 4 >nul

echo.
echo [3/3] Starting Cloudflare Tunnel (Worldwide Access)...
echo ========================================================
echo   LOOK BELOW FOR YOUR PUBLIC HTTPS LINK!
echo   It will look like: https://xxxx.trycloudflare.com
echo ========================================================
echo.
cd /d "%~dp0"
cloudflared.exe tunnel --url http://localhost:5173
pause

