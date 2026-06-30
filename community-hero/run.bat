@echo off
echo =======================================================
echo     COMMUNITY HERO - HYPERLOCAL PROBLEM SOLVER
echo =======================================================
echo.
echo Starting local web server...
echo The app will open automatically in your browser.
echo If it doesn't, navigate manually to: http://localhost:8000
echo.
echo Press Ctrl+C in this command prompt to stop the server.
echo.
start "" "http://localhost:8000"
python -m http.server 8000
pause
