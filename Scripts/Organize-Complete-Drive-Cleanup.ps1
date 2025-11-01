#!/usr/bin/env pwsh
# Complete Drive Cleanup and Organization Script
# Organizes files from both C: and D: drives after PC crash

Write-Host "🗂️ COMPLETE DRIVE CLEANUP AND ORGANIZATION" -ForegroundColor Cyan
Write-Host "🔍 Scanning C: and D: drives for scattered files..." -ForegroundColor Yellow
Write-Host "📁 Organizing everything into numbered categories..." -ForegroundColor Yellow
Write-Host ""

# Create organization structure
$organizeDir = "D:\Organized"
$categories = @{
    "01-AI-Models" = @("BigDaddyG", "Ollama", "Cursor", "AI", "Copilot", "ChatGPT", "Claude", "Grok", "DeepSeek", "Supernova", "Agent", "Model", "LLM", "GPT")
    "02-IDE-Projects" = @("IDE", "VSCode", "Studio", "Eclipse", "IntelliJ", "Sublime", "Atom", "Brackets", "Code", "Editor", "Extension", "Plugin")
    "03-Tools-Utilities" = @("Tool", "Utility", "Launcher", "Manager", "Helper", "Assistant", "Setup", "Install", "Portable", "Executable")
    "04-Compilers" = @("Compiler", "Build", "Make", "CMake", "GCC", "Clang", "MSVC", "JDK", "SDK", "Toolchain", "Nasm", "Mingw")
    "05-Tests-Debug" = @("Test", "Debug", "Debugger", "Profiler", "Analyzer", "Check", "Verify", "Validate", "Spec", "Unit")
    "06-Documentation" = @("README", "Guide", "Manual", "Doc", "Help", "Tutorial", "Wiki", "Notes", "Instructions", "Changelog")
    "07-Scripts-PowerShell" = @("Script", "PowerShell", "Batch", "Shell", "Command", "Automation", "Deploy", "Setup", "Config")
    "08-Web-Frontend" = @("HTML", "CSS", "JS", "Web", "Frontend", "UI", "UX", "React", "Vue", "Angular", "Bootstrap", "Tailwind")
    "09-Backend-Services" = @("Server", "API", "Backend", "Service", "Proxy", "Gateway", "Database", "SQL", "MongoDB", "Redis")
    "10-Data-Configs" = @("Config", "Data", "Log", "Cache", "Temp", "Settings", "Preferences", "Registry", "Database", "Storage")
    "11-Temp-Working" = @("Temp", "Working", "Draft", "WIP", "Scratch", "Sandbox", "Playground", "Experiment", "Test")
    "12-Archives-Backups" = @("Backup", "Archive", "Zip", "Rar", "7z", "Tar", "Gz", "Bz2", "Old", "Previous", "Version")
    "13-Recovery-Files" = @("Recovery", "Recovered", "Restored", "Crash", "Emergency", "Rescue", "Salvage", "Restore")
    "14-Desktop-Files" = @("Desktop", "Shortcut", "Link", "Recent", "Quick", "Access", "Frequent")
    "15-Downloads-Files" = @("Download", "Downloaded", "Install", "Setup", "Installer", "Package", "Bundle")
}

# Create organized directory structure
Write-Host "📁 Creating organization structure..." -ForegroundColor Yellow
foreach ($category in $categories.Keys) {
    $categoryPath = Join-Path $organizeDir $category
    New-Item -ItemType Directory -Path $categoryPath -Force | Out-Null
    Write-Host "  ✅ Created: $category" -ForegroundColor Green
}

# Function to categorize file
function Get-FileCategory {
    param([string]$fileName, [string]$filePath)
    
    $fileName = $fileName.ToLower()
    $filePath = $filePath.ToLower()
    
    foreach ($category in $categories.GetEnumerator()) {
        foreach ($keyword in $category.Value) {
            if ($fileName -like "*$($keyword.ToLower())*" -or $filePath -like "*$($keyword.ToLower())*") {
                return $category.Key
            }
        }
    }
    
    # Default categorization by extension
    $ext = [System.IO.Path]::GetExtension($fileName).ToLower()
    switch ($ext) {
        {$_ -in @(".py", ".ipynb", ".pkl", ".h5", ".model")} { return "01-AI-Models" }
        {$_ -in @(".js", ".ts", ".jsx", ".tsx", ".vue", ".svelte", ".html", ".css", ".scss")} { return "08-Web-Frontend" }
        {$_ -in @(".ps1", ".bat", ".cmd", ".sh", ".bash")} { return "07-Scripts-PowerShell" }
        {$_ -in @(".md", ".txt", ".doc", ".docx", ".pdf")} { return "06-Documentation" }
        {$_ -in @(".exe", ".msi", ".dmg", ".deb", ".rpm")} { return "03-Tools-Utilities" }
        {$_ -in @(".zip", ".rar", ".7z", ".tar", ".gz")} { return "12-Archives-Backups" }
        {$_ -in @(".log", ".tmp", ".temp", ".cache")} { return "11-Temp-Working" }
        {$_ -in @(".json", ".xml", ".yaml", ".yml", ".ini", ".cfg")} { return "10-Data-Configs" }
        {$_ -in @(".cpp", ".c", ".h", ".hpp", ".java", ".go", ".rs", ".py")} { return "04-Compilers" }
        default { return "11-Temp-Working" }
    }
}

# Scan and organize files
$fileCount = 0
$organizedCount = 0
$errors = @()

Write-Host "🔍 Scanning C: drive..." -ForegroundColor Yellow
$cDrivePaths = @(
    "$env:USERPROFILE\Desktop",
    "$env:USERPROFILE\Downloads", 
    "$env:USERPROFILE\Documents",
    "$env:USERPROFILE\AppData\Local\Temp",
    "$env:USERPROFILE\AppData\Roaming",
    "C:\Temp",
    "C:\Windows\Temp"
)

foreach ($path in $cDrivePaths) {
    if (Test-Path $path) {
        Write-Host "  📂 Scanning: $path" -ForegroundColor Cyan
        try {
            $files = Get-ChildItem -Path $path -Recurse -File -ErrorAction SilentlyContinue | Where-Object { $_.Length -gt 0 }
            foreach ($file in $files) {
                $fileCount++
                $category = Get-FileCategory $file.Name $file.FullName
                $destDir = Join-Path $organizeDir $category
                $destFile = Join-Path $destDir $file.Name
                
                try {
                    Copy-Item $file.FullName $destFile -Force
                    $organizedCount++
                    Write-Host "    ✅ $($file.Name) -> $category" -ForegroundColor Green
                } catch {
                    $errors += "Failed to copy $($file.FullName): $($_.Exception.Message)"
                }
            }
        } catch {
            Write-Host "    ❌ Error scanning $path : $($_.Exception.Message)" -ForegroundColor Red
        }
    }
}

Write-Host "🔍 Scanning D: drive..." -ForegroundColor Yellow
try {
    $dFiles = Get-ChildItem -Path "D:\" -Recurse -File -ErrorAction SilentlyContinue | Where-Object { 
        $_.Length -gt 0 -and 
        $_.DirectoryName -notlike "*Organized*" -and
        $_.DirectoryName -notlike "*node_modules*" -and
        $_.DirectoryName -notlike "*\.git*"
    }
    
    foreach ($file in $dFiles) {
        $fileCount++
        $category = Get-FileCategory $file.Name $file.FullName
        $destDir = Join-Path $organizeDir $category
        $destFile = Join-Path $destDir $file.Name
        
        try {
            Copy-Item $file.FullName $destFile -Force
            $organizedCount++
            Write-Host "    ✅ $($file.Name) -> $category" -ForegroundColor Green
        } catch {
            $errors += "Failed to copy $($file.FullName): $($_.Exception.Message)"
        }
    }
} catch {
    Write-Host "    ❌ Error scanning D: drive: $($_.Exception.Message)" -ForegroundColor Red
}

# Generate Table of Contents
Write-Host "📋 Generating Table of Contents..." -ForegroundColor Yellow
$tocPath = Join-Path $organizeDir "TABLE-OF-CONTENTS.md"
$tocContent = @"
# Complete Drive Organization - Table of Contents

**Generated:** $(Get-Date -Format "yyyy-MM-dd HH:mm:ss")
**Total Files Scanned:** $fileCount
**Files Organized:** $organizedCount
**Errors:** $($errors.Count)

## 📁 Organization Categories

"@

foreach ($category in $categories.Keys | Sort-Object) {
    $categoryPath = Join-Path $organizeDir $category
    $files = Get-ChildItem -Path $categoryPath -File -ErrorAction SilentlyContinue
    $fileSize = ($files | Measure-Object -Property Length -Sum).Sum
    $fileSizeMB = [math]::Round($fileSize / 1MB, 2)
    
    $tocContent += @"

### $category
- **File Count:** $($files.Count)
- **Total Size:** $fileSizeMB MB
- **Path:** `$categoryPath`

**Files:**
"@
    
    foreach ($file in $files | Sort-Object Name) {
        $fileSizeKB = [math]::Round($file.Length / 1KB, 2)
        $tocContent += "`n- `$($file.Name)` ($fileSizeKB KB)"
    }
}

$tocContent += @"

## 🚀 Quick Access Commands

```powershell
# Open organized directory
explorer D:\Organized

# Open specific category
explorer "D:\Organized\01-AI-Models"
explorer "D:\Organized\02-IDE-Projects"
explorer "D:\Organized\08-Web-Frontend"

# Search for specific files
Get-ChildItem "D:\Organized" -Recurse -Name "*BigDaddyG*"
Get-ChildItem "D:\Organized" -Recurse -Name "*.html"
```

## 🔧 HTML Files Ready to Open

All HTML files are now in `D:\Organized\08-Web-Frontend\` and ready to open in your browser!

## ⚠️ Errors (if any)

"@

if ($errors.Count -gt 0) {
    foreach ($error in $errors) {
        $tocContent += "`n- $error"
    }
} else {
    $tocContent += "`nNo errors occurred during organization."
}

$tocContent += @"

---
*Generated by Complete Drive Cleanup Script*
*All files organized alphabetically by category*
"@

Set-Content -Path $tocPath -Value $tocContent -Encoding UTF8

Write-Host ""
Write-Host "🎉 ORGANIZATION COMPLETE!" -ForegroundColor Green
Write-Host "📊 Files Scanned: $fileCount" -ForegroundColor Cyan
Write-Host "📁 Files Organized: $organizedCount" -ForegroundColor Cyan
Write-Host "📋 Table of Contents: $tocPath" -ForegroundColor Cyan
Write-Host "🔍 Open organized files: explorer D:\Organized" -ForegroundColor Yellow
Write-Host ""

if ($errors.Count -gt 0) {
    Write-Host "⚠️ Errors occurred: $($errors.Count)" -ForegroundColor Red
    foreach ($error in $errors) {
        Write-Host "  - $error" -ForegroundColor Red
    }
}

Write-Host "🚀 Ready for your next browser project!" -ForegroundColor Green
