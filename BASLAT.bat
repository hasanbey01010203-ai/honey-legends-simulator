@echo off
chcp 65001 >nul
rem Honey Legends Simulator: kurulum gerektirmez, varsayilan tarayicida acilir.
if exist "%~dp0release\oyna.html" (
  start "" "%~dp0release\oyna.html"
) else (
  echo release\oyna.html bulunamadi. Once "npm install", "npm run build" ve "npm run pack" calistirin.
  pause
)
