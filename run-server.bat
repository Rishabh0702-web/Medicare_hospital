@echo off
title MediCare Hospital - Local Server
color 0A
echo.
echo ========================================
echo  MediCare Hospital Server
echo  Starting on http://localhost:8080
echo ========================================
echo.
echo Server is running...
echo DO NOT CLOSE THIS WINDOW!
echo.
echo Open in browser: http://localhost:8080/dashboard.html
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

npx http-server -p 8080 -c-1

pause
