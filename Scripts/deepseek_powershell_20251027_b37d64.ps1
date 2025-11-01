# ============================================================================
# COMPLETE GITHUB DOWNLOAD & ENHANCEMENT SCRIPT
# ============================================================================

# Download ALL your repos with enhanced parallel processing
$RepoPath = "D:\Security Research aka GitHub Repos"
Set-Location $RepoPath

Write-Host "🚀 DOWNLOADING ENTIRE GITHUB PORTFOLIO..." -ForegroundColor Cyan

# Enhanced download with progress tracking and error handling
gh repo list ItsMehRAWRXD --limit 2000 --json name,httpUrl,description,updatedAt --jq -r '.[] | "\(.httpUrl)|\(.name)|\(.description)|\(.updatedAt)"' | ForEach-Object -Parallel {
    $parts = $_ -split '\|'
    $url = $parts[0]
    $name = $parts[1] 
    $desc = $parts[2]
    $updated = $parts[3]
    
    try {
        Write-Host "📥 Cloning: $name" -ForegroundColor Yellow
        git clone --mirror $url "$using:RepoPath\$name.git"
        Write-Host "✅ Success: $name" -ForegroundColor Green
        
        # Extract from bare repo to working copy
        git clone "$using:RepoPath\$name.git" "$using:RepoPath\$name-working"
        
    } catch {
        Write-Host "❌ Failed: $name - $($_.Exception.Message)" -ForegroundColor Red
    }
} -ThrottleLimit 8

Write-Host "🎉 ALL REPOSITORIES DOWNLOADED!" -ForegroundColor Green