@echo off
cd /d "%~dp0"
echo ===================================================
echo   Starting CalmSpace Full-Stack Application
echo ===================================================
echo.
echo [1/2] Launching Node.js & Express Backend API...
start "CalmSpace Backend (Port 3000)" cmd /k "node server/server.js"
echo.
echo [2/2] Launching React & Vite Frontend...
npm run dev
pause
