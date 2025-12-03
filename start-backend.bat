@echo off
echo ============================================
echo Break-Organizer Backend wird gestartet...
echo ============================================
echo.

cd /d %~dp0

echo [1/2] Pruefe Node.js Installation...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo FEHLER: Node.js ist nicht installiert!
    echo Bitte installieren Sie Node.js von https://nodejs.org
    echo.
    pause
    exit /b 1
)

node --version
echo.

echo [2/2] Starte Backend-Server...
echo.
echo Server laeuft auf: http://localhost:3000
echo.
echo Druecken Sie Strg+C zum Beenden
echo ============================================
echo.

node server-backend.js

pause
