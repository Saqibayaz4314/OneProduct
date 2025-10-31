@echo off
echo ========================================
echo   Starting OneProduct MERN Application
echo ========================================
echo.
echo Starting Backend Server (Port 3000)...
echo Starting Frontend Server (Port 5173/5174)...
echo.
echo ========================================
echo   Press Ctrl+C to stop all servers
echo ========================================
echo.

cd /d "%~dp0"
npm run dev

pause
