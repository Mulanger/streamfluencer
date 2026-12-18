@echo off
title Streamfluencer
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js hittades inte. Installera Node.js 20 eller senare fran https://nodejs.org och kor sedan start.bat igen.
  pause
  exit /b 1
)

if not exist node_modules (
  echo Installerar paket, forsta gangen tar det en minut...
  call npm install
  if errorlevel 1 (
    echo npm install misslyckades.
    pause
    exit /b 1
  )
)

echo Startar Streamfluencer pa http://localhost:5173
call npm run dev
pause
