@echo off
echo 🛡️ Fixing Windows Defender Exclusions for BigDaddyG Development...
echo ⚠️ This script needs to run as Administrator to modify Windows Defender settings.
echo.

REM Check if running as administrator
net session >nul 2>&1
if %errorLevel% == 0 (
    echo ✅ Running as Administrator - proceeding with exclusions...
    echo.
    
    REM Add directory exclusions
    echo 📁 Adding directory exclusions...
    powershell -Command "Add-MpPreference -ExclusionPath 'D:\'"
    powershell -Command "Add-MpPreference -ExclusionPath 'D:\puppeteer-agent'"
    powershell -Command "Add-MpPreference -ExclusionPath 'D:\BigDaddyG*'"
    powershell -Command "Add-MpPreference -ExclusionPath 'D:\code-supernova*'"
    powershell -Command "Add-MpPreference -ExclusionPath 'D:\agents'"
    powershell -Command "Add-MpPreference -ExclusionPath 'D:\core'"
    powershell -Command "Add-MpPreference -ExclusionPath 'D:\frontend'"
    powershell -Command "Add-MpPreference -ExclusionPath 'D:\config'"
    powershell -Command "Add-MpPreference -ExclusionPath 'D:\tools'"
    powershell -Command "Add-MpPreference -ExclusionPath 'D:\generated'"
    powershell -Command "Add-MpPreference -ExclusionPath 'D:\BIGDADDYG-RECOVERY'"
    powershell -Command "Add-MpPreference -ExclusionPath 'C:\Users\HiH8e\.cursor'"
    powershell -Command "Add-MpPreference -ExclusionPath 'C:\Users\HiH8e\AppData\Roaming\Cursor'"
    powershell -Command "Add-MpPreference -ExclusionPath 'C:\Users\HiH8e\AppData\Local\Cursor'"
    
    echo.
    echo 📄 Adding file extension exclusions...
    powershell -Command "Add-MpPreference -ExclusionExtension '.js'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.ts'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.jsx'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.tsx'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.py'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.html'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.css'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.json'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.md'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.txt'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.bat'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.ps1'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.sh'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.php'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.cpp'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.c'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.h'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.java'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.go'"
    powershell -Command "Add-MpPreference -ExclusionExtension '.rs'"
    
    echo.
    echo ⚙️ Adding process exclusions...
    powershell -Command "Add-MpPreference -ExclusionProcess 'node.exe'"
    powershell -Command "Add-MpPreference -ExclusionProcess 'npm.exe'"
    powershell -Command "Add-MpPreference -ExclusionProcess 'npx.exe'"
    powershell -Command "Add-MpPreference -ExclusionProcess 'electron.exe'"
    powershell -Command "Add-MpPreference -ExclusionProcess 'Cursor.exe'"
    powershell -Command "Add-MpPreference -ExclusionProcess 'code.exe'"
    powershell -Command "Add-MpPreference -ExclusionProcess 'python.exe'"
    powershell -Command "Add-MpPreference -ExclusionProcess 'python3.exe'"
    
    echo.
    echo 🎉 Windows Defender exclusions configured successfully!
    echo 📝 Your development files should now be protected from automatic deletion.
    echo 🔍 Check Windows Security > Virus & threat protection > Exclusions to verify.
    echo.
    pause
) else (
    echo ❌ This script must be run as Administrator!
    echo 💡 Right-click on this file and select "Run as administrator"
    echo.
    pause
)
