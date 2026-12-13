@echo off
title ParkWise - Local Launcher
echo ========================================================
echo        PARKWISE SIH - STARTING LOCAL SERVERS
echo ========================================================
echo.
echo [1/2] Starting FastAPI Backend (Port 8000)...
start "ParkWise Backend (FastAPI)" cmd /k "cd /d "%~dp0" && python -m uvicorn src.backend.main:app --port 8000 --reload"

echo [2/2] Starting Vite React Frontend (Port 5173)...
start "ParkWise Frontend (Vite)" cmd /k "cd /d "%~dp0" && npm run dev -- --port 5173 --host"

echo.
echo ========================================================
echo   Both servers are starting in separate windows!
echo   - Local Web UI: http://localhost:5173
echo   - API Swagger Docs: http://localhost:8000/docs
echo   - Check your Wi-Fi IP with 'ipconfig' for mobile access
echo ========================================================
timeout /t 3 >nul
start http://localhost:5173

