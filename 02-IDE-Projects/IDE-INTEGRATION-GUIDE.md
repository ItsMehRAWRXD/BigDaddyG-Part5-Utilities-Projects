# IDE Integration Guide - Universal Compiler Toolchain

## 🎯 Use Universal Compiler Like Microsoft Toolchain in VS Code/Cursor

This guide shows you how to integrate the Universal Compiler Infrastructure into VS Code/Cursor **exactly like** you would use MSVC, Clang, MinGW, or NASM.

---

## 📦 **Portable Setup (No Installation Required)**

### **Step 1: Create Portable Toolchain Directory**

```powershell
# Create portable toolchain structure
New-Item "D:\UniversalCompiler" -ItemType Directory -Force
New-Item "D:\UniversalCompiler\bin" -ItemType Directory -Force
New-Item "D:\UniversalCompiler\lib" -ItemType Directory -Force
New-Item "D:\UniversalCompiler\include" -ItemType Directory -Force
```

### **Step 2: Create Portable Compiler Wrapper**

```powershell
# D:\UniversalCompiler\bin\ucc.bat
@echo off
REM Universal Compiler - Portable Wrapper
pwsh.exe -ExecutionPolicy Bypass -NoProfile -File "%~dp0ucc.ps1" %*
```

```powershell
# D:\UniversalCompiler\bin\ucc.ps1
param(
    [Parameter(ValueFromRemainingArguments)]
    [string[]]$Arguments
)

# Load universal compiler
. D:\COMPLETE-UNIVERSAL-COMPILER-INTEGRATION.ps1

# Parse GCC/Clang-style arguments
$inputFiles = @()
$outputFile = $null
$optimize = 'none'
$debug = $false
$compileOnly = $false
$assembleOnly = $false
$targetFormat = 'PE32+'

for ($i = 0; $i -lt $Arguments.Count; $i++) {
    $arg = $Arguments[$i]
    
    switch -Regex ($arg) {
        '^-o$' {
            $outputFile = $Arguments[++$i]
        }
        '^-O0$' { $optimize = 'none' }
        '^-O1$' { $optimize = 'O1' }
        '^-O2$' { $optimize = 'O2' }
        '^-O3$' { $optimize = 'O3' }
        '^-g$' { $debug = $true }
        '^-c$' { $compileOnly = $true }
        '^-S$' { $assembleOnly = $true }
        '^--target=.*linux.*$' { $targetFormat = 'ELF64' }
        '^--target=.*darwin.*$' { $targetFormat = 'Mach-O' }
        default {
            if ($arg -notmatch '^-') {
                $inputFiles += $arg
            }
        }
    }
}

# Compile
$mode = if ($compileOnly) { 'compile' } elseif ($assembleOnly) { 'assemble' } else { 'full' }

try {
    Invoke-UniversalCompiler -InputFiles $inputFiles `
                             -OutputFile $outputFile `
                             -Mode $mode `
                             -TargetFormat $targetFormat `
                             -Optimization $optimize `
                             -Debug:$debug
    exit 0
} catch {
    Write-Error $_
    exit 1
}
```

Save this to: `D:\UniversalCompiler\bin\ucc.ps1`

---

## 🔧 **VS Code / Cursor Integration**

### **Method 1: tasks.json (Build Tasks)**

Create `.vscode/tasks.json` in your project:

```json
{
    "version": "2.0.0",
    "tasks": [
        {
            "label": "Universal Compiler: Build",
            "type": "shell",
            "command": "D:\\UniversalCompiler\\bin\\ucc.bat",
            "args": [
                "${file}",
                "-o",
                "${fileDirname}\\${fileBasenameNoExtension}.exe"
            ],
            "group": {
                "kind": "build",
                "isDefault": true
            },
            "presentation": {
                "reveal": "always",
                "panel": "shared",
                "clear": true
            },
            "problemMatcher": {
                "owner": "universal-compiler",
                "fileLocation": "absolute",
                "pattern": {
                    "regexp": "^(.*):(\\d+):(\\d+):\\s+(warning|error):\\s+(.*)$",
                    "file": 1,
                    "line": 2,
                    "column": 3,
                    "severity": 4,
                    "message": 5
                }
            }
        },
        {
            "label": "Universal Compiler: Build & Run",
            "type": "shell",
            "command": "D:\\UniversalCompiler\\bin\\ucc.bat",
            "args": [
                "${file}",
                "-o",
                "${fileDirname}\\${fileBasenameNoExtension}.exe",
                "&&",
                "${fileDirname}\\${fileBasenameNoExtension}.exe"
            ],
            "group": "build",
            "presentation": {
                "reveal": "always",
                "panel": "shared"
            }
        },
        {
            "label": "Universal Compiler: Build Multi-File",
            "type": "shell",
            "command": "pwsh.exe",
            "args": [
                "-ExecutionPolicy", "Bypass",
                "-Command",
                "Import-Module D:\\OmegaBuild.psm1; Build-Language -Path ${workspaceFolder}\\*.c -OutDir ${workspaceFolder}\\build"
            ],
            "group": "build",
            "presentation": {
                "reveal": "always",
                "panel": "shared"
            }
        },
        {
            "label": "Universal Compiler: Compile Only (Object File)",
            "type": "shell",
            "command": "D:\\UniversalCompiler\\bin\\ucc.bat",
            "args": [
                "-c",
                "${file}",
                "-o",
                "${fileDirname}\\${fileBasenameNoExtension}.o"
            ],
            "group": "build"
        },
        {
            "label": "Universal Compiler: Debug Build",
            "type": "shell",
            "command": "D:\\UniversalCompiler\\bin\\ucc.bat",
            "args": [
                "-g",
                "${file}",
                "-o",
                "${fileDirname}\\${fileBasenameNoExtension}.exe"
            ],
            "group": "build"
        },
        {
            "label": "Universal Compiler: Optimized Build",
            "type": "shell",
            "command": "D:\\UniversalCompiler\\bin\\ucc.bat",
            "args": [
                "-O2",
                "${file}",
                "-o",
                "${fileDirname}\\${fileBasenameNoExtension}.exe"
            ],
            "group": "build"
        },
        {
            "label": "Universal Compiler: Cross-Compile for Linux",
            "type": "shell",
            "command": "D:\\UniversalCompiler\\bin\\ucc.bat",
            "args": [
                "--target=x86_64-pc-linux-gnu",
                "${file}",
                "-o",
                "${fileDirname}\\${fileBasenameNoExtension}"
            ],
            "group": "build"
        }
    ]
}
```

**Usage**: 
- Press `Ctrl+Shift+B` to build
- Select task from Command Palette (`Ctrl+Shift+P` → "Tasks: Run Task")

---

### **Method 2: c_cpp_properties.json (IntelliSense)**

Create `.vscode/c_cpp_properties.json`:

```json
{
    "configurations": [
        {
            "name": "Universal Compiler",
            "includePath": [
                "${workspaceFolder}/**",
                "D:/UniversalCompiler/include",
                "D:/powlang/include"
            ],
            "defines": [
                "_DEBUG",
                "UNICODE",
                "_UNICODE"
            ],
            "compilerPath": "D:/UniversalCompiler/bin/ucc.bat",
            "cStandard": "c17",
            "cppStandard": "c++17",
            "intelliSenseMode": "windows-gcc-x64",
            "compilerArgs": [
                "-O2"
            ]
        }
    ],
    "version": 4
}
```

---

### **Method 3: launch.json (Debugging)**

Create `.vscode/launch.json`:

```json
{
    "version": "0.2.0",
    "configurations": [
        {
            "name": "Universal Compiler: Debug",
            "type": "cppdbg",
            "request": "launch",
            "program": "${fileDirname}\\${fileBasenameNoExtension}.exe",
            "args": [],
            "stopAtEntry": false,
            "cwd": "${fileDirname}",
            "environment": [],
            "externalConsole": false,
            "MIMode": "gdb",
            "miDebuggerPath": "gdb.exe",
            "preLaunchTask": "Universal Compiler: Debug Build",
            "setupCommands": [
                {
                    "description": "Enable pretty-printing for gdb",
                    "text": "-enable-pretty-printing",
                    "ignoreFailures": true
                }
            ]
        }
    ]
}
```

---

### **Method 4: settings.json (Workspace Settings)**

Create `.vscode/settings.json`:

```json
{
    "files.associations": {
        "*.plang": "c",
        "*.ucc": "c"
    },
    "terminal.integrated.env.windows": {
        "PATH": "D:\\UniversalCompiler\\bin;${env:PATH}"
    },
    "C_Cpp.default.compilerPath": "D:/UniversalCompiler/bin/ucc.bat",
    "C_Cpp.default.intelliSenseMode": "windows-gcc-x64",
    "C_Cpp.default.includePath": [
        "${workspaceFolder}/**",
        "D:/UniversalCompiler/include"
    ],
    "editor.formatOnSave": false,
    "files.autoSave": "afterDelay",
    "code-runner.executorMap": {
        "c": "D:\\UniversalCompiler\\bin\\ucc.bat $fullFileName -o $dir\\$fileNameWithoutExt.exe && $dir\\$fileNameWithoutExt.exe",
        "cpp": "D:\\UniversalCompiler\\bin\\ucc.bat $fullFileName -o $dir\\$fileNameWithoutExt.exe && $dir\\$fileNameWithoutExt.exe"
    }
}
```

---

## 🎨 **Cursor AI Integration**

### **Method 5: Cursor Rules (.cursorrules)**

Create `.cursorrules` in your project root:

```
# Universal Compiler Toolchain Configuration

## Compiler
Use the Universal Compiler Infrastructure at D:\UniversalCompiler\bin\ucc.bat

## Build Commands
- Single file: ucc.bat file.c -o output.exe
- Multi-file: ucc.bat main.c utils.c -o program.exe
- Debug: ucc.bat -g file.c -o output.exe
- Optimize: ucc.bat -O2 file.c -o output.exe
- Cross-compile: ucc.bat --target=x86_64-pc-linux-gnu file.c -o output

## Supported Languages
C, C++, Rust, Go, Zig, D, Nim, Crystal, V, JavaScript, TypeScript, Python, Ruby, PHP, Perl, Lua, PowerShell, Bash, R, Java, Kotlin, Scala, Clojure, Haskell, OCaml, F#, Elixir, Erlang, Swift, Dart, Julia, Fortran, Ada, Pascal, COBOL, Assembly, PowerLang

## Features
- Multi-file compilation
- Object file generation
- Symbol resolution & linking
- Debug symbols (DWARF/PDB/dSYM)
- Optimization (-O0 to -O3)
- Cross-compilation (Windows/Linux/macOS)
- Dynamic linking (DLL/SO/DYLIB)
```

---

## 📝 **Command Palette Integration**

### **Add to VS Code Commands**

Create `.vscode/extensions/universal-compiler/package.json`:

```json
{
    "name": "universal-compiler",
    "displayName": "Universal Compiler",
    "description": "Universal Compiler Infrastructure for 37+ languages",
    "version": "1.0.0",
    "engines": {
        "vscode": "^1.50.0"
    },
    "categories": ["Programming Languages", "Other"],
    "contributes": {
        "commands": [
            {
                "command": "universal-compiler.build",
                "title": "Universal Compiler: Build"
            },
            {
                "command": "universal-compiler.buildAndRun",
                "title": "Universal Compiler: Build & Run"
            },
            {
                "command": "universal-compiler.debug",
                "title": "Universal Compiler: Debug Build"
            },
            {
                "command": "universal-compiler.optimize",
                "title": "Universal Compiler: Optimized Build"
            },
            {
                "command": "universal-compiler.crossCompile",
                "title": "Universal Compiler: Cross-Compile"
            }
        ],
        "keybindings": [
            {
                "command": "universal-compiler.build",
                "key": "ctrl+shift+b",
                "when": "editorTextFocus"
            },
            {
                "command": "universal-compiler.buildAndRun",
                "key": "ctrl+shift+r",
                "when": "editorTextFocus"
            }
        ]
    }
}
```

---

## 🚀 **Quick Setup Script**

Run this to set everything up automatically:

```powershell
# D:\setup-ide-integration.ps1

Write-Host "`n════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "  Universal Compiler IDE Integration Setup" -ForegroundColor Cyan
Write-Host "════════════════════════════════════════════════`n" -ForegroundColor Cyan

# 1. Create portable toolchain directory
Write-Host "[1/5] Creating portable toolchain..." -ForegroundColor Yellow
$toolchainDir = "D:\UniversalCompiler"
New-Item "$toolchainDir\bin" -ItemType Directory -Force | Out-Null
New-Item "$toolchainDir\lib" -ItemType Directory -Force | Out-Null
New-Item "$toolchainDir\include" -ItemType Directory -Force | Out-Null

# 2. Create compiler wrapper
Write-Host "[2/5] Creating compiler wrapper (ucc.bat)..." -ForegroundColor Yellow
@'
@echo off
pwsh.exe -ExecutionPolicy Bypass -NoProfile -File "%~dp0ucc.ps1" %*
'@ | Out-File "$toolchainDir\bin\ucc.bat" -Encoding ASCII

@'
param([Parameter(ValueFromRemainingArguments)][string[]]$Arguments)
. D:\COMPLETE-UNIVERSAL-COMPILER-INTEGRATION.ps1
$inputFiles = @(); $outputFile = $null; $optimize = 'none'; $debug = $false
$compileOnly = $false; $targetFormat = 'PE32+'
for ($i = 0; $i -lt $Arguments.Count; $i++) {
    switch -Regex ($Arguments[$i]) {
        '^-o$' { $outputFile = $Arguments[++$i] }
        '^-O[0-3]$' { $optimize = $Arguments[$i] -replace '-O', 'O' }
        '^-g$' { $debug = $true }
        '^-c$' { $compileOnly = $true }
        '^--target=.*linux.*$' { $targetFormat = 'ELF64' }
        '^--target=.*darwin.*$' { $targetFormat = 'Mach-O' }
        default { if ($Arguments[$i] -notmatch '^-') { $inputFiles += $Arguments[$i] } }
    }
}
$mode = if ($compileOnly) { 'compile' } else { 'full' }
try {
    Invoke-UniversalCompiler -InputFiles $inputFiles -OutputFile $outputFile `
        -Mode $mode -TargetFormat $targetFormat -Optimization $optimize -Debug:$debug
    exit 0
} catch { Write-Error $_; exit 1 }
'@ | Out-File "$toolchainDir\bin\ucc.ps1" -Encoding UTF8

# 3. Add to PATH
Write-Host "[3/5] Adding to PATH..." -ForegroundColor Yellow
$currentPath = [Environment]::GetEnvironmentVariable('Path', 'User')
if ($currentPath -notlike "*$toolchainDir\bin*") {
    [Environment]::SetEnvironmentVariable('Path', "$currentPath;$toolchainDir\bin", 'User')
    Write-Host "  ✓ Added to user PATH" -ForegroundColor Green
} else {
    Write-Host "  ○ Already in PATH" -ForegroundColor Gray
}

# 4. Create VS Code config template
Write-Host "[4/5] Creating VS Code config templates..." -ForegroundColor Yellow
$vscodeDir = ".\.vscode"
if (-not (Test-Path $vscodeDir)) {
    New-Item $vscodeDir -ItemType Directory | Out-Null
}

# tasks.json
@"
{
    "version": "2.0.0",
    "tasks": [
        {
            "label": "Build with Universal Compiler",
            "type": "shell",
            "command": "ucc.bat",
            "args": ["\${file}", "-o", "\${fileDirname}\\\${fileBasenameNoExtension}.exe"],
            "group": {"kind": "build", "isDefault": true}
        }
    ]
}
"@ | Out-File "$vscodeDir\tasks.json" -Encoding UTF8

# c_cpp_properties.json
@"
{
    "configurations": [{
        "name": "Universal Compiler",
        "compilerPath": "$toolchainDir\\bin\\ucc.bat",
        "cStandard": "c17",
        "cppStandard": "c++17",
        "intelliSenseMode": "windows-gcc-x64"
    }],
    "version": 4
}
"@ | Out-File "$vscodeDir\c_cpp_properties.json" -Encoding UTF8

Write-Host "  ✓ Created tasks.json" -ForegroundColor Green
Write-Host "  ✓ Created c_cpp_properties.json" -ForegroundColor Green

# 5. Test installation
Write-Host "[5/5] Testing installation..." -ForegroundColor Yellow
Write-Output "int main() { return 0; }" | Out-File test.c -Encoding ASCII
try {
    & "$toolchainDir\bin\ucc.bat" test.c -o test.exe
    if (Test-Path test.exe) {
        Write-Host "  ✓ Compiler works!" -ForegroundColor Green
        Remove-Item test.c, test.exe -ErrorAction SilentlyContinue
    }
} catch {
    Write-Host "  ⚠ Test failed: $_" -ForegroundColor Yellow
}

Write-Host "`n════════════════════════════════════════════════" -ForegroundColor Green
Write-Host "  ✓ IDE Integration Complete!" -ForegroundColor Green
Write-Host "════════════════════════════════════════════════`n" -ForegroundColor Green

Write-Host "Usage:" -ForegroundColor Cyan
Write-Host "  1. Open VS Code/Cursor" -ForegroundColor White
Write-Host "  2. Press Ctrl+Shift+B to build" -ForegroundColor White
Write-Host "  3. Or use: ucc.bat myfile.c -o output.exe" -ForegroundColor White
Write-Host ""
```

Run it:
```powershell
.\setup-ide-integration.ps1
```

---

## 📋 **Usage Examples**

### **In VS Code/Cursor Terminal**

```powershell
# Build single file
ucc.bat hello.c -o hello.exe

# Build with optimization
ucc.bat app.c -O2 -o app.exe

# Build with debug symbols
ucc.bat program.c -g -o program.exe

# Multi-file project
ucc.bat main.c utils.c math.c -o program.exe

# Compile to object file only
ucc.bat module.c -c -o module.o

# Cross-compile for Linux
ucc.bat app.c --target=x86_64-pc-linux-gnu -o app
```

### **Using Keyboard Shortcuts**

- `Ctrl+Shift+B` - Build current file
- `Ctrl+Shift+R` - Build & Run
- `F5` - Debug (with launch.json configured)

### **Using Command Palette**

1. Press `Ctrl+Shift+P`
2. Type "Universal Compiler"
3. Select:
   - Build
   - Build & Run
   - Debug Build
   - Optimized Build
   - Cross-Compile

---

## 🎯 **Comparison with Other Toolchains**

| Feature | MSVC | MinGW | Clang | Universal Compiler |
|---------|------|-------|-------|-------------------|
| **IDE Integration** | ✅ | ✅ | ✅ | ✅ |
| **tasks.json Support** | ✅ | ✅ | ✅ | ✅ |
| **IntelliSense** | ✅ | ✅ | ✅ | ✅ |
| **Debugging** | ✅ | ✅ | ✅ | ✅ |
| **Portable** | ❌ | ✅ | ⚠️ | ✅ |
| **Multi-language** | ⚠️ C/C++/C# | ⚠️ C/C++ | ⚠️ C/C++/Obj-C | ✅ **37 languages** |
| **Cross-compile** | ❌ | ⚠️ Limited | ✅ | ✅ |
| **Single command** | `cl.exe` | `gcc.exe` | `clang.exe` | `ucc.bat` |

---

## 🔧 **Advanced Configuration**

### **Custom Build Profiles**

Create `build-profiles.json`:

```json
{
    "debug": {
        "flags": ["-g", "-O0"],
        "defines": ["DEBUG", "_DEBUG"]
    },
    "release": {
        "flags": ["-O3"],
        "defines": ["NDEBUG", "RELEASE"]
    },
    "portable": {
        "flags": ["-static", "-O2"],
        "defines": ["PORTABLE"]
    }
}
```

### **Multi-Project Workspace**

```json
{
    "folders": [
        {"path": "./project1"},
        {"path": "./project2"}
    ],
    "settings": {
        "terminal.integrated.env.windows": {
            "UCC_PATH": "D:\\UniversalCompiler\\bin"
        }
    }
}
```

---

## 🎉 **Summary**

You now have the Universal Compiler integrated into VS Code/Cursor **exactly like** MSVC, MinGW, Clang, or NASM:

✅ **Command-line tool**: `ucc.bat` (like `cl.exe`, `gcc.exe`, `clang.exe`)  
✅ **Build tasks**: `Ctrl+Shift+B` to build  
✅ **IntelliSense**: Full code completion  
✅ **Debugging**: F5 to debug  
✅ **Portable**: No installation, just copy `D:\UniversalCompiler`  
✅ **Multi-language**: 37 languages vs their 1-3  
✅ **Cross-platform**: Build for Windows/Linux/macOS  

**Use it just like any other compiler!** 🚀

🕯️ **Fiat Compilatio in IDE!**

