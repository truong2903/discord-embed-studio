@echo off
title Discord Embed & Components Studio
cd /d "%~dp0"

where python >nul 2>nul
if %errorlevel%==0 (
    echo Starting local studio server at http://localhost:8765 ...
    start "" http://localhost:8765
    python -m http.server 8765
    goto :eof
)

echo Python not found. Opening index.html directly in your default browser...
start "" "%~dp0index.html"
