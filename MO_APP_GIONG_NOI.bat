@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Khong tim thay Node.js! Dang mo truc tiep index.html...
  start "" "index.html"
  exit /b
)
node tools\serve.js
pause
