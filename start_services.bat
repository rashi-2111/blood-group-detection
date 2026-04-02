@echo off
echo Starting Blood Group Detection Services...
echo.

echo Starting Flask Backend...
start "Flask Backend" cmd /k "python app.py"

echo Waiting for backend to start...
timeout /t 5 /nobreak > nul

echo Starting Next.js Frontend...
cd "web interface"
start "Next.js Frontend" cmd /k "npm run dev"

echo.
echo Services are starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to close this window...
pause > nul
