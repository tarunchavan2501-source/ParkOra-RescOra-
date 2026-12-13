@echo off
title Team Rocket - SIH 2026 Worldwide Hosting Launcher
echo ======================================================================
echo          TEAM ROCKET - SMART INDIA HACKATHON 2026
echo          WORLDWIDE CLOUDFLARE HOSTING LAUNCHER
echo ======================================================================
echo.

echo [1/4] Starting Parking Backend (FastAPI - Port 8000)...
start "Parkora Backend" cmd /k "cd /d "%~dp0AI-Based-Parking-Demand-Prediction" && python -m uvicorn src.backend.main:app --port 8000"

echo [2/4] Starting Breakdown Backend (FastAPI - Port 8001)...
start "Rescora Backend" cmd /k "cd /d "%~dp0Vehicle-Breakdown-Assistance-Platform" && python -m uvicorn src.backend.main:app --port 8001"

echo [3/4] Starting Frontends (Ports 5173 & 5174)...
start "Parkora UI" cmd /k "cd /d "%~dp0AI-Based-Parking-Demand-Prediction" && npm run dev -- --port 5173 --host"
start "Rescora UI" cmd /k "cd /d "%~dp0Vehicle-Breakdown-Assistance-Platform" && npm run dev -- --port 5174 --host"

echo.
echo Waiting 5 seconds for local servers to initialize...
timeout /t 5 >nul

echo.
echo [4/4] Launching Dual Cloudflare Tunnels (Worldwide Access)...
python "%~dp0scratch\start_dual_tunnels.py"
pause
