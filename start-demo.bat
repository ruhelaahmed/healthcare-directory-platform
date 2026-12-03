@echo off
echo ========================================
echo Healthcare Directory Demo
echo Created for Asad Lodhi (Freelancer.com)
echo ========================================
echo.
echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul
echo.
echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd frontend && npm run dev"
echo.
echo ========================================
echo Demo is starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo ========================================
echo.
echo Press any key to open the demo in your browser...
pause >nul
start http://localhost:3000
