@echo off
title BigDaddyG Orchestra - Starting...
color 0A

echo.
echo ========================================
echo   BigDaddyG Orchestra Server
echo ========================================
echo.
echo Starting your AI orchestra...
echo.

REM Make sure Ollama is running first
echo [1/3] Checking Ollama...
ollama list >nul 2>&1
if errorlevel 1 (
    echo    Starting Ollama backend...
    start /B ollama serve
    timeout /t 3 /nobreak >nul
)
echo    ✅ Ollama ready

REM Start the BigDaddyG Orchestra Server
echo.
echo [2/3] Starting BigDaddyG Orchestra Server...
cd /d "D:\Security Research aka GitHub Repos\neuro-symphonic-workspace"
start "BigDaddyG Orchestra" cmd /k "node BigDaddyG-Orchestra-Server.js"
timeout /t 2 /nobreak >nul
echo    ✅ Orchestra server started on port 11441

REM Open the IDE
echo.
echo [3/3] Opening Cursor IDE...
start "" "C:\Users\HiH8e\OneDrive\Desktop\FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html"
echo    ✅ IDE opened

echo.
echo ========================================
echo   ✅ BigDaddyG Orchestra is LIVE!
echo ========================================
echo.
echo   Server: http://localhost:11441
echo   Models: Latest, Code, Debug, Crypto
echo   Backend: Ollama (REAL 4.7GB model)
echo.
echo Press any key to stop everything...
pause >nul

REM Cleanup
taskkill /F /FI "WINDOWTITLE eq BigDaddyG Orchestra*" >nul 2>&1
echo.
echo ✅ Orchestra stopped.

