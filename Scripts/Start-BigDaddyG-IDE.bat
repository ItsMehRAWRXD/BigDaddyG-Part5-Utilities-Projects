@echo off
echo Starting BigDaddyG IDE with Ollama backend...
echo.

REM Start Ollama in background (silent)
start /B ollama serve

REM Wait 2 seconds for Ollama to start
timeout /t 2 /nobreak >nul

REM Open the IDE
start "" "FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html"

echo.
echo ✅ IDE opened with Ollama backend running!
echo Press any key to close Ollama when done...
pause >nul

REM Stop Ollama
taskkill /F /IM ollama.exe 2>nul
echo Ollama stopped.

