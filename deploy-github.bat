@echo off
cd /d "%~dp0"

where git >nul 2>nul
if errorlevel 1 (
  echo Git was not found. Install it from https://git-scm.com/download/win
  echo ^(default options are fine^), then run this script again.
  pause
  exit /b 1
)

if exist ".git" goto update

echo First-time setup - publishing this dashboard to GitHub Pages.
echo.
echo Before running: create an EMPTY repository on github.com
echo ^(Public, no README, no .gitignore^).
echo.
set /p REPO_URL=Paste the repo URL, e.g. https://github.com/USER/stock-signals.git: 
if "%REPO_URL%"=="" (
  echo No URL entered - nothing done.
  pause
  exit /b 1
)

git config user.email >nul 2>nul
if not errorlevel 1 goto have_identity
echo.
echo Git needs a name and email for commits ^(stored in this repo only^):
set /p GIT_NAME=Your name: 
set /p GIT_EMAIL=Your email: 
git config user.name "%GIT_NAME%"
git config user.email "%GIT_EMAIL%"
:have_identity

echo.
git init
git add -A
git commit -m "Initial commit: Stock Signals dashboard"
git branch -M main
git remote add origin "%REPO_URL%"
git push -u origin main
if errorlevel 1 (
  echo Push failed - check the URL. A browser window may open asking you to
  echo log in to GitHub; allow it, then run this script again.
  pause
  exit /b 1
)
echo.
echo Pushed! One-time browser step to turn on hosting:
echo   1. Open the repo on github.com - Settings - Pages
echo   2. Source: "Deploy from a branch"   Branch: main   Folder: / ^(root^)   Save
echo   3. Your site goes live at https://YOUR-USERNAME.github.io/REPO-NAME/
pause
exit /b 0

:update
git add -A
git diff --cached --quiet
if errorlevel 1 git commit -m "Data update %date% %time%"
echo.
echo Pushing to GitHub...
git push
if errorlevel 1 (
  echo Push failed - check your internet connection, then run this again.
) else (
  echo.
  echo Updates pushed. GitHub Pages refreshes within a minute or two.
)
pause
