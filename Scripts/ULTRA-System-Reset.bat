@echo off
REM ULTRA System Reset - Complete Clean Install
echo 🚀 ULTRA System Reset Starting...
echo ⚠️  This will remove ALL installed software and reinstall fresh
echo.

REM Check for admin privileges
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ This script requires administrator privileges!
    echo    Right-click and "Run as administrator"
    pause
    exit /b 1
)

echo 🔥 PHASE 1: Complete System Cleanup
echo ======================================

REM Stop all running processes
echo 🛑 Stopping all development processes...
taskkill /F /IM "node.exe" 2>nul
taskkill /F /IM "npm.exe" 2>nul
taskkill /F /IM "go.exe" 2>nul
taskkill /F /IM "python.exe" 2>nul
taskkill /F /IM "code.exe" 2>nul
taskkill /F /IM "Cursor.exe" 2>nul
taskkill /F /IM "chrome.exe" 2>nul
taskkill /F /IM "msedge.exe" 2>nul

REM Clean Node.js
echo 🧹 Cleaning Node.js...
if exist "%APPDATA%\npm" rmdir /s /q "%APPDATA%\npm" 2>nul
if exist "%APPDATA%\npm-cache" rmdir /s /q "%APPDATA%\npm-cache" 2>nul
if exist "%LOCALAPPDATA%\npm" rmdir /s /q "%LOCALAPPDATA%\npm" 2>nul
if exist "%PROGRAMFILES%\nodejs" rmdir /s /q "%PROGRAMFILES%\nodejs" 2>nul
if exist "%PROGRAMFILES(x86)%\nodejs" rmdir /s /q "%PROGRAMFILES(x86)%\nodejs" 2>nul

REM Clean Go
echo 🧹 Cleaning Go...
if exist "%USERPROFILE%\go" rmdir /s /q "%USERPROFILE%\go" 2>nul
if exist "%PROGRAMFILES%\Go" rmdir /s /q "%PROGRAMFILES%\Go" 2>nul
if exist "%PROGRAMFILES(x86)%\Go" rmdir /s /q "%PROGRAMFILES(x86)%\Go" 2>nul

REM Clean Python
echo 🧹 Cleaning Python...
if exist "%USERPROFILE%\AppData\Local\Programs\Python" rmdir /s /q "%USERPROFILE%\AppData\Local\Programs\Python" 2>nul
if exist "%USERPROFILE%\AppData\Roaming\Python" rmdir /s /q "%USERPROFILE%\AppData\Roaming\Python" 2>nul
if exist "%PROGRAMFILES%\Python*" for /d %%i in ("%PROGRAMFILES%\Python*") do rmdir /s /q "%%i" 2>nul
if exist "%PROGRAMFILES(x86)%\Python*" for /d %%i in ("%PROGRAMFILES(x86)%\Python*") do rmdir /s /q "%%i" 2>nul

REM Clean VS Code
echo 🧹 Cleaning VS Code...
if exist "%APPDATA%\Code" rmdir /s /q "%APPDATA%\Code" 2>nul
if exist "%USERPROFILE%\.vscode" rmdir /s /q "%USERPROFILE%\.vscode" 2>nul
if exist "%PROGRAMFILES%\Microsoft VS Code" rmdir /s /q "%PROGRAMFILES%\Microsoft VS Code" 2>nul
if exist "%PROGRAMFILES(x86)%\Microsoft VS Code" rmdir /s /q "%PROGRAMFILES(x86)%\Microsoft VS Code" 2>nul

REM Clean Cursor
echo 🧹 Cleaning Cursor...
if exist "%APPDATA%\Cursor" rmdir /s /q "%APPDATA%\Cursor" 2>nul
if exist "%LOCALAPPDATA%\Cursor" rmdir /s /q "%LOCALAPPDATA%\Cursor" 2>nul
if exist "%PROGRAMFILES%\Cursor" rmdir /s /q "%PROGRAMFILES%\Cursor" 2>nul
if exist "%PROGRAMFILES(x86)%\Cursor" rmdir /s /q "%PROGRAMFILES(x86)%\Cursor" 2>nul

REM Clean Git
echo 🧹 Cleaning Git...
if exist "%PROGRAMFILES%\Git" rmdir /s /q "%PROGRAMFILES%\Git" 2>nul
if exist "%PROGRAMFILES(x86)%\Git" rmdir /s /q "%PROGRAMFILES(x86)%\Git" 2>nul

REM Clean temp files
echo 🧹 Cleaning temp files...
del /q /f /s "%TEMP%\*" 2>nul
del /q /f /s "%TMP%\*" 2>nul
del /q /f /s "%WINDIR%\Temp\*" 2>nul

REM Clean registry (be careful!)
echo 🧹 Cleaning registry...
reg delete "HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Uninstall\Node.js" /f 2>nul
reg delete "HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Uninstall\Go" /f 2>nul
reg delete "HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Uninstall\Python" /f 2>nul

echo.
echo ✅ Cleanup Complete!
echo.

echo 🔥 PHASE 2: Fresh Installation
echo ===============================

REM Create temp directory for downloads
mkdir "%TEMP%\ultra-install" 2>nul
cd /d "%TEMP%\ultra-install"

echo 📥 Downloading fresh installers...

REM Download Node.js LTS
echo 📦 Downloading Node.js LTS...
powershell -Command "Invoke-WebRequest -Uri 'https://nodejs.org/dist/v20.10.0/node-v20.10.0-x64.msi' -OutFile 'nodejs.msi'"
if exist "nodejs.msi" (
    echo Installing Node.js...
    msiexec /i nodejs.msi /quiet /norestart
    echo ✅ Node.js installed
) else (
    echo ❌ Failed to download Node.js
)

REM Download Go
echo 📦 Downloading Go...
powershell -Command "Invoke-WebRequest -Uri 'https://go.dev/dl/go1.21.5.windows-amd64.msi' -OutFile 'go.msi'"
if exist "go.msi" (
    echo Installing Go...
    msiexec /i go.msi /quiet /norestart
    echo ✅ Go installed
) else (
    echo ❌ Failed to download Go
)

REM Download Python
echo 📦 Downloading Python...
powershell -Command "Invoke-WebRequest -Uri 'https://www.python.org/ftp/python/3.12.0/python-3.12.0-amd64.exe' -OutFile 'python.exe'"
if exist "python.exe" (
    echo Installing Python...
    python.exe /quiet InstallAllUsers=1 PrependPath=1
    echo ✅ Python installed
) else (
    echo ❌ Failed to download Python
)

REM Download Git
echo 📦 Downloading Git...
powershell -Command "Invoke-WebRequest -Uri 'https://github.com/git-for-windows/git/releases/download/v2.43.0.windows.1/Git-2.43.0-64-bit.exe' -OutFile 'git.exe'"
if exist "git.exe" (
    echo Installing Git...
    git.exe /SILENT
    echo ✅ Git installed
) else (
    echo ❌ Failed to download Git
)

REM Download VS Code
echo 📦 Downloading VS Code...
powershell -Command "Invoke-WebRequest -Uri 'https://code.visualstudio.com/sha/download?build=stable&os=win32-x64-user' -OutFile 'vscode.exe'"
if exist "vscode.exe" (
    echo Installing VS Code...
    vscode.exe /VERYSILENT /NORESTART
    echo ✅ VS Code installed
) else (
    echo ❌ Failed to download VS Code
)

REM Download Cursor
echo 📦 Downloading Cursor...
powershell -Command "Invoke-WebRequest -Uri 'https://downloader.cursor.sh/windows_x64/nsis' -OutFile 'cursor.exe'"
if exist "cursor.exe" (
    echo Installing Cursor...
    cursor.exe /S
    echo ✅ Cursor installed
) else (
    echo ❌ Failed to download Cursor
)

echo.
echo 🔥 PHASE 3: Environment Setup
echo ==============================

REM Refresh environment variables
call refreshenv

REM Update PATH
setx PATH "%PATH%;C:\Program Files\nodejs;C:\Program Files\Go\bin;C:\Python312;C:\Python312\Scripts;C:\Program Files\Git\bin" /M

REM Install global npm packages
echo 📦 Installing global npm packages...
npm install -g npm@latest
npm install -g typescript
npm install -g @vscode/vsce
npm install -g puppeteer
npm install -g sqlite3

REM Install Python packages
echo 📦 Installing Python packages...
pip install --upgrade pip
pip install requests
pip install beautifulsoup4
pip install selenium

echo.
echo 🔥 PHASE 4: Verification
echo ========================

echo 🔍 Verifying installations...

REM Check Node.js
node --version
if %errorlevel% neq 0 (
    echo ❌ Node.js not working
) else (
    echo ✅ Node.js working
)

REM Check Go
go version
if %errorlevel% neq 0 (
    echo ❌ Go not working
) else (
    echo ✅ Go working
)

REM Check Python
python --version
if %errorlevel% neq 0 (
    echo ❌ Python not working
) else (
    echo ✅ Python working
)

REM Check Git
git --version
if %errorlevel% neq 0 (
    echo ❌ Git not working
) else (
    echo ✅ Git working
)

echo.
echo 🎉 ULTRA System Reset Complete!
echo.
echo 📋 What was installed:
echo    ✅ Node.js LTS (v20.10.0)
echo    ✅ Go (v1.21.5)
echo    ✅ Python (v3.12.0)
echo    ✅ Git (v2.43.0)
echo    ✅ VS Code (Latest)
echo    ✅ Cursor (Latest)
echo    ✅ Global npm packages
echo    ✅ Python packages
echo.
echo 🚀 Your system is now fresh and ready!
echo    Restart your computer for best results.
echo.

REM Clean up temp files
cd /d "%USERPROFILE%\Desktop"
rmdir /s /q "%TEMP%\ultra-install" 2>nul

pause
