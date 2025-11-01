# Start Complete IDE with Terminal & File Access
Write-Host "`n╔════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║  🚀 Starting Full-Featured IDE            ║" -ForegroundColor Cyan
Write-Host "╠════════════════════════════════════════════╣" -ForegroundColor Cyan
Write-Host "║  Backend Server + Ollama + Frontend       ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════╝`n" -ForegroundColor Cyan

# Check Node.js
Write-Host "📋 Checking requirements..." -ForegroundColor Yellow
$nodeInstalled = Get-Command node -ErrorAction SilentlyContinue

if (-not $nodeInstalled) {
    Write-Host "❌ Node.js not found!" -ForegroundColor Red
    Write-Host "   Install from: https://nodejs.org`n" -ForegroundColor White
    Read-Host "Press Enter to exit"
    exit
}

Write-Host "✅ Node.js found: $(node --version)" -ForegroundColor Green

# Start Ollama
Write-Host "`n📡 Starting Ollama..." -ForegroundColor Yellow
$ollamaProcess = Get-Process -Name "ollama*" -ErrorAction SilentlyContinue

if (-not $ollamaProcess) {
    Start-Process -FilePath "D:\MyCoPilot-Complete-Portable\ollama\ollama.exe" -ArgumentList "serve" -WindowStyle Hidden
    Start-Sleep -Seconds 3
    Write-Host "✅ Ollama started" -ForegroundColor Green
} else {
    Write-Host "✅ Ollama already running" -ForegroundColor Green
}

# Start Backend Server
Write-Host "`n🔧 Starting IDE backend server..." -ForegroundColor Yellow
Set-Location "D:\Security Research aka GitHub Repos"

Start-Process powershell -ArgumentList "-NoExit", "-Command", "node ide-server.js" -WindowStyle Normal

Start-Sleep -Seconds 2
Write-Host "✅ Backend server starting..." -ForegroundColor Green

# Open IDE in Browser
Write-Host "`n🌐 Opening IDE in browser..." -ForegroundColor Yellow

$chromePath = "C:\Program Files\Google\Chrome\Application\chrome.exe"
if (Test-Path $chromePath) {
    Start-Process $chromePath -ArgumentList `
        "--disable-web-security", `
        "--user-data-dir=C:\temp\ide-full", `
        "--new-window", `
        "--app=file:///D:/Security%20Research%20aka%20GitHub%20Repos/CURSOR-CLONE-REAL-AI.html"
    
    Write-Host "✅ IDE opened!" -ForegroundColor Green
} else {
    Write-Host "⚠️  Chrome not found, opening default browser..." -ForegroundColor Yellow
    Start-Process "D:\Security Research aka GitHub Repos\CURSOR-CLONE-REAL-AI.html"
}

Write-Host "`n╔════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║  ✅ ALL SYSTEMS RUNNING                    ║" -ForegroundColor Green
Write-Host "╠════════════════════════════════════════════╣" -ForegroundColor Green
Write-Host "║  📡 Ollama: localhost:11434                ║" -ForegroundColor White
Write-Host "║  🔧 Backend: localhost:9000                ║" -ForegroundColor White
Write-Host "║  🌐 IDE: Browser window                    ║" -ForegroundColor White
Write-Host "╠════════════════════════════════════════════╣" -ForegroundColor Green
Write-Host "║  Features:                                 ║" -ForegroundColor White
Write-Host "║  ✅ Real AI models                         ║" -ForegroundColor White
Write-Host "║  ✅ PowerShell terminal                    ║" -ForegroundColor White
Write-Host "║  ✅ File system access                     ║" -ForegroundColor White
Write-Host "║  ✅ Browse all drives                      ║" -ForegroundColor White
Write-Host "╚════════════════════════════════════════════╝`n" -ForegroundColor Green

Write-Host "💡 To stop: Close the PowerShell window running node`n" -ForegroundColor Yellow

