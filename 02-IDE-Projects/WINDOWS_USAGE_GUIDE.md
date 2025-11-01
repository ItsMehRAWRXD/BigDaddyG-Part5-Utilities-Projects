# BigDaddyG Agent Orchestrator - Windows Usage Guide

Complete guide for using BigDaddyG on Windows systems.

---

## 📋 Table of Contents

1. [Quick Commands](#quick-commands)
2. [Navigation](#navigation)
3. [Running Scripts](#running-scripts)
4. [Monitoring](#monitoring)
5. [File Operations](#file-operations)
6. [PowerShell vs CMD](#powershell-vs-cmd)

---

## 🚀 Quick Commands

### Start BigDaddyG

#### Method 1: Simple Activation (Recommended)
```powershell
cd D:\BigDaddyG-Agent-Orchestrator
python activate_agents.py
```

#### Method 2: Full Orchestrator
```powershell
cd D:\BigDaddyG-Agent-Orchestrator
python agent_orchestrator.py
```

#### Method 3: Using Runner
```powershell
cd D:\BigDaddyG-Agent-Orchestrator
python run_orchestrator.py
```

---

## 📂 Navigation

### Change to Orchestrator Directory
```powershell
cd D:\BigDaddyG-Agent-Orchestrator
```

### Check Current Directory
```powershell
pwd
# or
Get-Location
```

### List Files
```powershell
ls
# or
dir
# or
Get-ChildItem
```

---

## ▶️ Running Scripts

### Using Python
```powershell
python script_name.py
```

### Using py (Python Launcher)
```powershell
py script_name.py
```

### Common Scripts

#### 1. Activate Agents
```powershell
python activate_agents.py
```
**Purpose:** Quick activation and introduction of all agents

#### 2. Start Orchestrator
```powershell
python agent_orchestrator.py
```
**Purpose:** Start full orchestrator with continuous running

#### 3. Run Orchestrator
```powershell
python run_orchestrator.py
```
**Purpose:** Run orchestrator via runner script

#### 4. Start API Server
```powershell
python enhanced_bigdaddyg_api.py
```
**Purpose:** Start FastAPI server on port 3003

---

## 📊 Monitoring

### View Agent Status
```powershell
Get-Content agent_status.json
```

### Format JSON Output
```powershell
python -c "import json; print(json.dumps(json.load(open('agent_status.json')), indent=2))"
```

### Check Logs
```powershell
# View orchestrator log
Get-Content logs\orchestrator.log

# View API log
Get-Content logs\api.log

# View last 50 lines
Get-Content logs\orchestrator.log -Tail 50

# Follow log (live updates)
Get-Content logs\orchestrator.log -Wait
```

### Check System Health
```powershell
# Test if orchestrator is running
Test-NetConnection -ComputerName localhost -Port 8001
```

---

## 📁 File Operations

### Create Directory
```powershell
New-Item -ItemType Directory -Path "D:\BigDaddyG-Agent-Orchestrator\logs"
```

### Copy Files
```powershell
Copy-Item source.txt destination.txt
```

### Move Files
```powershell
Move-Item source.txt destination\source.txt
```

### Delete Files
```powershell
Remove-Item file.txt
```

### Find Files
```powershell
# Find files by name
Get-ChildItem -Recurse -Filter "*.py"

# Find files by pattern
Get-ChildItem -Recurse -Include "*.log"
```

---

## 🔧 PowerShell Commands

### Check Python Version
```powershell
python --version
py --version
```

### Check Pip Packages
```powershell
pip list
```

### Install Dependencies
```powershell
pip install aiofiles aiohttp sqlalchemy
```

### Update Packages
```powershell
pip install --upgrade package_name
```

### Check Process Running
```powershell
Get-Process python
```

### Stop Process
```powershell
Stop-Process -Name python
# or by ID
Stop-Process -Id 1234
```

---

## 💻 PowerShell vs CMD

### In PowerShell (Recommended)

```powershell
# Change directory
cd D:\BigDaddyG-Agent-Orchestrator

# Run script
python activate_agents.py

# View logs
Get-Content logs\orchestrator.log
```

### In CMD (Legacy)

```cmd
REM Change directory
cd D:\BigDaddyG-Agent-Orchestrator

REM Run script
python activate_agents.py

REM View logs
type logs\orchestrator.log
```

**Differences:**
- PowerShell uses `Get-Content` instead of `type`
- PowerShell uses backticks for line continuation
- CMD uses `REM` for comments

---

## 🎯 Command Cheat Sheet

### Navigation
```powershell
cd D:\BigDaddyG-Agent-Orchestrator    # Go to orchestrator
cd ..                                   # Go up one level
cd \                                    # Go to root
```

### File Operations
```powershell
ls                                      # List files
cat file.txt                            # View file
notepad file.txt                        # Edit file
code file.txt                           # Open in VS Code
```

### System Info
```powershell
python --version                        # Python version
Get-ComputerInfo                        # System info
$env:PATH                               # View PATH
```

### Process Management
```powershell
Get-Process python                      # View Python processes
Stop-Process -Name python               # Stop Python
```

---

## 🛠️ Troubleshooting Commands

### Permission Denied
```powershell
# Run as administrator
Start-Process powershell -Verb runAs
```

### Module Not Found
```powershell
# Install missing module
pip install module_name
```

### Port Already in Use
```powershell
# Find process using port
Get-NetTCPConnection -LocalPort 3003

# Kill process
Stop-Process -Id <PID>
```

### File Locked
```powershell
# Check what's using the file
Get-Process | Where-Object {$_.Path -like "*file.txt*"}
```

---

## 📝 Common Tasks

### 1. Start Orchestrator on Boot
```powershell
# Create scheduled task
$action = New-ScheduledTaskAction -Execute "python" -Argument "D:\BigDaddyG-Agent-Orchestrator\agent_orchestrator.py" -WorkingDirectory "D:\BigDaddyG-Agent-Orchestrator"
$trigger = New-ScheduledTaskTrigger -AtStartup
Register-ScheduledTask -TaskName "BigDaddyG Orchestrator" -Action $action -Trigger $trigger
```

### 2. Create Desktop Shortcut
```powershell
$WshShell = New-Object -comObject WScript.Shell
$Shortcut = $WshShell.CreateShortcut("$Home\Desktop\BigDaddyG.lnk")
$Shortcut.TargetPath = "python"
$Shortcut.Arguments = "D:\BigDaddyG-Agent-Orchestrator\activate_agents.py"
$Shortcut.WorkingDirectory = "D:\BigDaddyG-Agent-Orchestrator"
$Shortcut.Save()
```

### 3. Add to PATH
```powershell
# Check current PATH
$env:PATH

# Add to PATH (current session)
$env:PATH += ";D:\BigDaddyG-Agent-Orchestrator"

# Add to PATH permanently
[Environment]::SetEnvironmentVariable("PATH", $env:PATH + ";D:\BigDaddyG-Agent-Orchestrator", "User")
```

---

## 🔍 Advanced Monitoring

### Monitor File Changes
```powershell
$watcher = New-Object System.IO.FileSystemWatcher
$watcher.Path = "D:\BigDaddyG-Agent-Orchestrator\logs"
$watcher.Filter = "*.log"
$watcher.NotifyFilter = [System.IO.NotifyFilters]::LastWrite
$watcher.EnableRaisingEvents = $true
Register-ObjectEvent $watcher "Changed" -Action { Get-Content $Event.SourceEventArgs.FullPath -Tail 20 }
```

### Monitor System Resources
```powershell
# CPU Usage
Get-Counter "\Processor(_Total)\% Processor Time"

# Memory Usage
Get-Counter "\Memory\Available MBytes"

# Disk Usage
Get-Counter "\PhysicalDisk(_Total)\% Disk Time"
```

---

## 🎨 Custom Aliases

Create shortcuts for common commands:

```powershell
# Add to PowerShell profile
notepad $PROFILE

# Add these lines:
Set-Alias -Name bdg -Value "python D:\BigDaddyG-Agent-Orchestrator\activate_agents.py"
Set-Alias -Name bdgmon -Value "Get-Content D:\BigDaddyG-Agent-Orchestrator\logs\orchestrator.log -Wait"
```

**Usage:**
```powershell
bdg                # Start BigDaddyG
bdgmon             # Monitor logs
```

---

## 📞 Quick Reference

| Task | Command |
|------|---------|
| Start orchestrator | `python agent_orchestrator.py` |
| Activate agents | `python activate_agents.py` |
| View status | `Get-Content agent_status.json` |
| Check logs | `Get-Content logs\orchestrator.log` |
| Stop process | `Stop-Process -Name python` |
| Install deps | `pip install aiofiles aiohttp sqlalchemy` |

---

**Last Updated:** 2025-10-26  
**Platform:** Windows 10/11  
**PowerShell:** 5.1+
