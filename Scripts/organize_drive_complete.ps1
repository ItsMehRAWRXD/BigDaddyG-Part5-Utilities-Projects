# D: Drive Organization Script with Table of Contents
# This script will organize your entire D: drive alphabetically and create a TOC

Write-Host "🚀 Starting D: Drive Organization..." -ForegroundColor Green

# Create the main organization structure
$folders = @(
    "01-AI-Models",
    "02-IDE-Projects", 
    "03-Tools-Utilities",
    "04-Compilers",
    "05-Tests-Debug",
    "06-Documentation",
    "07-Scripts-PowerShell",
    "08-Web-Frontend",
    "09-Backend-Services",
    "10-Data-Configs",
    "11-Temp-Working",
    "12-Archives-Backups"
)

# Create all folders
foreach ($folder in $folders) {
    $path = "D:\$folder"
    if (!(Test-Path $path)) {
        New-Item -ItemType Directory -Path $path -Force
        Write-Host "✅ Created folder: $folder" -ForegroundColor Cyan
    }
}

# Get all files in D: root (excluding folders we just created)
$rootFiles = Get-ChildItem "D:\" -File | Where-Object { $_.Name -notlike "organize_drive*" }

Write-Host "📁 Found $($rootFiles.Count) files to organize..." -ForegroundColor Yellow

# File categorization rules
$fileCategories = @{
    "01-AI-Models" = @("ollama", "model", "ai", "neural", "llm", "chat", "copilot", "agent", "bigdaddyg", "rawrz")
    "02-IDE-Projects" = @("ide", "editor", "vscode", "cursor", "mycopilot", "workspace", "project")
    "03-Tools-Utilities" = @("tool", "utility", "manager", "launcher", "setup", "install", "batch", "exe")
    "04-Compilers" = @("compiler", "build", "make", "nasm", "asm", "c", "cpp", "java", "python", "rust", "go")
    "05-Tests-Debug" = @("test", "debug", "benchmark", "verify", "check", "validate")
    "06-Documentation" = @("readme", "guide", "manual", "doc", "md", "txt", "summary", "report")
    "07-Scripts-PowerShell" = @("ps1", "bat", "sh", "cmd", "script")
    "08-Web-Frontend" = @("html", "css", "js", "json", "web", "frontend", "ui")
    "09-Backend-Services" = @("server", "api", "backend", "service", "proxy", "daemon")
    "10-Data-Configs" = @("config", "json", "yaml", "xml", "ini", "cfg", "data", "log")
    "11-Temp-Working" = @("temp", "tmp", "working", "scratch", "draft")
    "12-Archives-Backups" = @("backup", "archive", "zip", "rar", "7z", "tar", "gz")
}

# Function to categorize a file
function Get-FileCategory {
    param($fileName)
    
    $fileName = $fileName.ToLower()
    
    foreach ($category in $fileCategories.GetEnumerator()) {
        foreach ($keyword in $category.Value) {
            if ($fileName -like "*$keyword*") {
                return $category.Key
            }
        }
    }
    
    # Default category based on extension
    $extension = [System.IO.Path]::GetExtension($fileName).ToLower()
    switch ($extension) {
        {$_ -in @(".ps1", ".bat", ".sh", ".cmd")} { return "07-Scripts-PowerShell" }
        {$_ -in @(".html", ".css", ".js", ".json")} { return "08-Web-Frontend" }
        {$_ -in @(".md", ".txt", ".doc", ".docx")} { return "06-Documentation" }
        {$_ -in @(".exe", ".msi", ".dll")} { return "03-Tools-Utilities" }
        default { return "11-Temp-Working" }
    }
}

# Move files to appropriate folders
$movedFiles = @()
$errors = @()

foreach ($file in $rootFiles) {
    try {
        $category = Get-FileCategory $file.Name
        $destination = "D:\$category\$($file.Name)"
        
        # Handle duplicate names
        $counter = 1
        $originalDestination = $destination
        while (Test-Path $destination) {
            $nameWithoutExt = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)
            $extension = [System.IO.Path]::GetExtension($file.Name)
            $destination = "D:\$category\$($nameWithoutExt)_$counter$extension"
            $counter++
        }
        
        Move-Item $file.FullName $destination -Force
        $movedFiles += [PSCustomObject]@{
            OriginalName = $file.Name
            Category = $category
            NewPath = $destination
            Size = $file.Length
        }
        Write-Host "📦 Moved: $($file.Name) → $category" -ForegroundColor Green
    }
    catch {
        $errors += "❌ Failed to move $($file.Name): $($_.Exception.Message)"
        Write-Host "❌ Error moving $($file.Name): $($_.Exception.Message)" -ForegroundColor Red
    }
}

# Create Table of Contents
$tocPath = "D:\TABLE_OF_CONTENTS.txt"
$toc = @"
╔══════════════════════════════════════════════════════════════════════════════╗
║                           D: DRIVE TABLE OF CONTENTS                        ║
║                        Generated: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')                    ║
╚══════════════════════════════════════════════════════════════════════════════╝

📊 ORGANIZATION SUMMARY:
   • Total Files Organized: $($movedFiles.Count)
   • Categories Created: $($folders.Count)
   • Errors: $($errors.Count)

📁 FOLDER STRUCTURE:
"@

foreach ($folder in $folders) {
    $fileCount = (Get-ChildItem "D:\$folder" -File -ErrorAction SilentlyContinue).Count
    $toc += "`n   $folder ($fileCount files)"
}

$toc += "`n`n📋 DETAILED FILE LISTING:`n"

# Group files by category
$groupedFiles = $movedFiles | Group-Object Category | Sort-Object Name

foreach ($group in $groupedFiles) {
    $toc += "`n╔══════════════════════════════════════════════════════════════════════════════╗`n"
    $toc += "║ $($group.Name.PadRight(78)) ║`n"
    $toc += "╚══════════════════════════════════════════════════════════════════════════════╝`n"
    
    foreach ($file in $group.Group | Sort-Object OriginalName) {
        $sizeKB = [math]::Round($file.Size / 1KB, 2)
        $toc += "   • $($file.OriginalName.PadRight(50)) ($sizeKB KB)`n"
    }
}

# Add errors if any
if ($errors.Count -gt 0) {
    $toc += "`n`n❌ ERRORS ENCOUNTERED:`n"
    foreach ($error in $errors) {
        $toc += "   $error`n"
    }
}

# Add quick access section
$toc += "`n`n🚀 QUICK ACCESS COMMANDS:`n"
$toc += "   • Open IDE Projects: cd D:\02-IDE-Projects`n"
$toc += "   • Open AI Models: cd D:\01-AI-Models`n"
$toc += "   • Open Tools: cd D:\03-Tools-Utilities`n"
$toc += "   • Open Scripts: cd D:\07-Scripts-PowerShell`n"

# Write TOC to file
$toc | Out-File -FilePath $tocPath -Encoding UTF8

Write-Host "`n✅ ORGANIZATION COMPLETE!" -ForegroundColor Green
Write-Host "📄 Table of Contents created: $tocPath" -ForegroundColor Cyan
Write-Host "📊 Files organized: $($movedFiles.Count)" -ForegroundColor Yellow
Write-Host "❌ Errors: $($errors.Count)" -ForegroundColor Red

# Open the TOC file
Start-Process notepad.exe $tocPath

Write-Host "`n🎉 Your D: drive is now organized and alphabetized!" -ForegroundColor Magenta
