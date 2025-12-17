@echo off
echo ========================================
echo  MediCare Hospital Appointment System
echo  Starting Python Web Server...
echo ========================================
echo.

REM Check if Python is installed
where python >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Python is not installed!
    echo.
    echo Please install Python from: https://www.python.org/
    echo OR use start-server.bat (requires Node.js)
    echo.
    pause
    exit /b 1
)

echo Python detected:
python --version
echo.

echo Starting HTTP server on port 8080...
echo.
echo Open your browser and go to:
echo   http://localhost:8080/dashboard.html
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

REM Start Python HTTP server
python -m http.server 8080

pause
