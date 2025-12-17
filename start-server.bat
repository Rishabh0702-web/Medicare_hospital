@echo off
echo ========================================
echo  MediCare Hospital Appointment System
echo  Starting Local Web Server...
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo After installation, run this script again.
    echo.
    pause
    exit /b 1
)

echo Node.js detected: 
node --version
echo.

echo Starting HTTP server on port 8080...
echo.
echo Once started, your browser will open automatically.
echo.
echo Dashboard URL: http://localhost:8080/dashboard.html
echo Test Page URL: http://localhost:8080/test.html
echo Status Page URL: http://localhost:8080/status.html
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

REM Start the server and open browser
npx http-server -p 8080 -o

pause
