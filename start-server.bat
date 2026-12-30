@echo off
cd /d "%~dp0"
set "SERVER_CMD="
where py >nul 2>nul && set "SERVER_CMD=py"
where python >nul 2>nul && set "SERVER_CMD=python"
if defined SERVER_CMD (
  echo Starting Stock Signals at http://localhost:8000  ^(Ctrl+C to stop^)
  %SERVER_CMD% -m http.server 8000
) else (
  echo Python was not found on this PC.
  echo Falling back to opening index.html directly in your browser...
  start "" "index.html"
)
pause
