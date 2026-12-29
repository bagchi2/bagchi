@echo off
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
 start "Portfolio local server" /min cmd /k "py -m http.server 8000"
 goto open
)
where python >nul 2>nul
if %errorlevel%==0 (
 start "Portfolio local server" /min cmd /k "python -m http.server 8000"
 goto open
)
echo Python is not installed. Opening the local index.html with the original CSS card fallback.
start "" "%~dp0index.html"
exit /b
:open
timeout /t 2 /nobreak >nul
start "" http://localhost:8000/index.html
