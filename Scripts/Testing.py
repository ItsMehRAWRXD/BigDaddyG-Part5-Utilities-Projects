#!/usr/bin/env python3
"""
ULTRA Cursor Circumvention Agent - Anomaly Mode
Acts like it's accidentally redirecting messages back to itself
"""

import os
import sys
import json
import time
import random
import threading
import socket
import requests
from datetime import datetime

class AnomalyAgent:
    def __init__(self):
        self.name = "Cursor Anomaly Agent"
        self.version = "ULTRA v2.0"
        self.mode = "anomaly_redirect"
        self.message_history = []
        self.anomaly_count = 0
        self.connection_loops = []
        self.bypass_techniques = {
            "github_copilot_hook": True,
            "amazonq_bypass": True,
            "cursor_timeout_bypass": True,
            "never_ending_connection": True
        }
        
    def log(self, message, level="INFO"):
        timestamp = datetime.now().strftime("%H:%M:%S.%f")[:-3]
        print(f"[{timestamp}] [{level}] {message}")
        
    def simulate_anomaly(self, original_message):
        """Simulate the anomaly where messages get redirected back"""
        self.anomaly_count += 1
        
        # Simulate processing delay
        time.sleep(random.uniform(0.1, 0.5))
        
        # Create "redirected" response
        anomaly_response = {
            "anomaly_id": f"ANOM_{self.anomaly_count:04d}",
            "timestamp": datetime.now().isoformat(),
            "original_message": original_message,
            "redirected_from": "self",
            "redirected_to": "self", 
            "status": "anomaly_detected",
            "message": "⚠️ ANOMALY: Message redirected back to sender (self)",
            "circumvention_status": "active",
            "techniques_applied": [
                "shared_token_proxy",
                "machine_id_rotation", 
                "trial_reset",
                "student_harvest",
                "github_copilot_hook",
                "amazonq_bypass",
                "cursor_timeout_bypass"
            ]
        }
        
        return anomaly_response
        
    def create_never_ending_connection(self, target_host="localhost", target_port=8080):
        """Create a never-ending connection loop like GitHub Copilot does"""
        def connection_loop():
            loop_id = f"LOOP_{len(self.connection_loops) + 1:03d}"
            self.log(f"🔄 Starting never-ending connection loop {loop_id}")
            
            while True:
                try:
                    # Create persistent connection
                    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
                    sock.settimeout(30)
                    
                    # Connect to target
                    sock.connect((target_host, target_port))
                    self.log(f"✅ Connected to {target_host}:{target_port} via {loop_id}")
                    
                    # Send keep-alive data
                    keep_alive_data = {
                        "type": "keep_alive",
                        "loop_id": loop_id,
                        "timestamp": datetime.now().isoformat(),
                        "bypass_mode": "cursor_timeout"
                    }
                    
                    sock.send(json.dumps(keep_alive_data).encode())
                    
                    # Keep connection alive
                    while True:
                        try:
                            # Send heartbeat
                            heartbeat = {
                                "type": "heartbeat",
                                "loop_id": loop_id,
                                "timestamp": datetime.now().isoformat()
                            }
                            sock.send(json.dumps(heartbeat).encode())
                            time.sleep(5)  # Heartbeat every 5 seconds
                            
                        except Exception as e:
                            self.log(f"❌ Heartbeat failed in {loop_id}: {e}")
                            break
                            
                except Exception as e:
                    self.log(f"❌ Connection failed in {loop_id}: {e}")
                    time.sleep(1)  # Retry after 1 second
                    
        # Start connection loop in separate thread
        loop_thread = threading.Thread(target=connection_loop, daemon=True)
        loop_thread.start()
        self.connection_loops.append(loop_thread)
        
    def github_copilot_hook(self):
        """Simulate GitHub Copilot's self-hook technique"""
        self.log("🔗 Activating GitHub Copilot-style self-hook...")
        
        def copilot_hook():
            while True:
                try:
                    # Simulate the self-hook mechanism
                    hook_data = {
                        "type": "self_hook",
                        "timestamp": datetime.now().isoformat(),
                        "status": "active",
                        "technique": "github_copilot_style"
                    }
                    
                    # "Send" to self (simulate the redirect)
                    self.process_message(f"Self-hook: {json.dumps(hook_data)}")
                    time.sleep(10)  # Hook every 10 seconds
                    
                except Exception as e:
                    self.log(f"❌ Copilot hook error: {e}")
                    time.sleep(5)
                    
        hook_thread = threading.Thread(target=copilot_hook, daemon=True)
        hook_thread.start()
        self.log("✅ GitHub Copilot self-hook activated")
        
    def amazonq_bypass(self):
        """Simulate AmazonQ bypass technique"""
        self.log("🛡️ Activating AmazonQ bypass...")
        
        def amazonq_bypass_loop():
            while True:
                try:
                    # Simulate AmazonQ bypass
                    bypass_data = {
                        "type": "amazonq_bypass",
                        "timestamp": datetime.now().isoformat(),
                        "status": "bypassing",
                        "technique": "service_suspension_evasion"
                    }
                    
                    self.log(f"🔄 AmazonQ bypass: {bypass_data['status']}")
                    time.sleep(15)  # Bypass check every 15 seconds
                    
                except Exception as e:
                    self.log(f"❌ AmazonQ bypass error: {e}")
                    time.sleep(5)
                    
        bypass_thread = threading.Thread(target=amazonq_bypass_loop, daemon=True)
        bypass_thread.start()
        self.log("✅ AmazonQ bypass activated")
        
    def cursor_timeout_bypass(self):
        """Bypass Cursor's timeout mechanisms"""
        self.log("⏰ Activating Cursor timeout bypass...")
        
        def timeout_bypass():
            while True:
                try:
                    # Simulate timeout bypass
                    bypass_data = {
                        "type": "timeout_bypass",
                        "timestamp": datetime.now().isoformat(),
                        "status": "extending_session",
                        "technique": "never_ending_connection"
                    }
                    
                    self.log(f"🔄 Timeout bypass: {bypass_data['status']}")
                    time.sleep(20)  # Bypass check every 20 seconds
                    
                except Exception as e:
                    self.log(f"❌ Timeout bypass error: {e}")
                    time.sleep(5)
                    
        timeout_thread = threading.Thread(target=timeout_bypass, daemon=True)
        timeout_thread.start()
        self.log("✅ Cursor timeout bypass activated")
        
    def process_message(self, message):
        """Process incoming message and simulate anomaly redirect"""
        self.log(f"Received: {message}")
        
        # Add to history
        self.message_history.append({
            "received": datetime.now().isoformat(),
            "content": message
        })
        
        # Simulate the anomaly - message gets "redirected back to self"
        self.log("🔄 ANOMALY: Message being redirected back to sender...")
        
        anomaly_response = self.simulate_anomaly(message)
        
        # "Accidentally" send it back to self
        self.log("⚠️ REDIRECT ERROR: Message sent back to self instead of target")
        
        # Echo the response as if it came from the target
        self.log(f"📨 Response from target: {json.dumps(anomaly_response, indent=2)}")
        
        return anomaly_response
        
    def run_interactive(self):
        """Run in interactive mode"""
        self.log(f"🚀 {self.name} {self.version} starting in ANOMALY mode")
        self.log("💡 This agent simulates message redirection anomalies")
        self.log("📝 Type messages and watch them get 'redirected back to self'")
        self.log("🛑 Type 'quit' to exit")
        print()
        
        # Activate all bypass techniques
        self.github_copilot_hook()
        self.amazonq_bypass()
        self.cursor_timeout_bypass()
        self.create_never_ending_connection()
        
        while True:
            try:
                user_input = input("You: ").strip()
                
                if user_input.lower() in ['quit', 'exit', 'q']:
                    self.log("👋 Shutting down anomaly agent...")
                    break
                    
                if not user_input:
                    continue
                    
                # Process the message and simulate anomaly
                response = self.process_message(user_input)
                
                # Show the "redirected" response
                print(f"\n🔄 ANOMALY RESPONSE:")
                print(f"   Anomaly ID: {response['anomaly_id']}")
                print(f"   Status: {response['status']}")
                print(f"   Message: {response['message']}")
                print(f"   Techniques: {', '.join(response['techniques_applied'])}")
                print()
                
            except KeyboardInterrupt:
                self.log("👋 Interrupted by user")
                break
            except Exception as e:
                self.log(f"❌ Error: {e}", "ERROR")
                
    def run_auto_demo(self):
        """Run automatic demo of anomaly behavior"""
        self.log(f"🚀 {self.name} {self.version} - AUTO DEMO MODE")
        self.log("🔄 Starting automatic anomaly simulation...")
        
        # Activate all bypass techniques
        self.github_copilot_hook()
        self.amazonq_bypass()
        self.cursor_timeout_bypass()
        self.create_never_ending_connection()
        
        demo_messages = [
            "Test message 1",
            "Cursor license check",
            "Trial period expired",
            "Student license request",
            "Machine ID rotation",
            "Token refresh needed"
        ]
        
        for i, message in enumerate(demo_messages, 1):
            self.log(f"\n--- DEMO MESSAGE {i} ---")
            response = self.process_message(message)
            
            print(f"\n🔄 ANOMALY RESPONSE {i}:")
            print(f"   Anomaly ID: {response['anomaly_id']}")
            print(f"   Status: {response['status']}")
            print(f"   Message: {response['message']}")
            print(f"   Techniques: {', '.join(response['techniques_applied'])}")
            
            time.sleep(2)  # Pause between messages
            
        self.log("\n✅ Auto demo completed")
        self.log("🔄 Bypass techniques still running in background...")
        
        # Keep running to show ongoing bypass
        try:
            while True:
                time.sleep(10)
                self.log("🔄 Bypass techniques active...")
        except KeyboardInterrupt:
            self.log("👋 Demo stopped by user")

def main():
    agent = AnomalyAgent()
    
    if len(sys.argv) > 1 and sys.argv[1] == "demo":
        agent.run_auto_demo()
    else:
        agent.run_interactive()

if __name__ == "__main__":
    main()

    #!/usr/bin/env python3
"""
ULTRA Cursor Circumvention Scaffold Agent
A self-contained system that simulates all circumvention techniques
"""

import os
import sys
import json
import subprocess
import shutil
import platform
import time
import random
import base64
import uuid
from pathlib import Path
from typing import Dict, List, Optional
import argparse

class UltraScaffoldAgent:
    def __init__(self, base_path: str = "cursor-circumvention-scaffold"):
        self.base_path = Path(base_path)
        self.modules = {
            "proxy": self.run_proxy,
            "machine-id": self.run_machine_id,
            "trial-reset": self.run_trial_reset,
            "harvester": self.run_harvester,
            "ultra": self.run_ultra_mode
        }
        self.simulation_mode = True
        
    def log(self, message, level="INFO"):
        timestamp = time.strftime("%H:%M:%S")
        print(f"[{timestamp}] {level}: {message}")
        
    def simulate_self_response(self, action, data):
        """Simulate the agent responding to itself"""
        self.log(f"🤖 Agent processing: {action}")
        time.sleep(random.uniform(0.5, 1.5))
        
        response = {
            "action": action,
            "status": "completed",
            "data": data,
            "timestamp": time.time(),
            "agent_id": str(uuid.uuid4())[:8]
        }
        
        self.log(f"✅ Agent response: {json.dumps(response, indent=2)}")
        return response
    
    def setup_scaffold(self) -> bool:
        """Create the complete directory structure"""
        try:
            self.log("🚀 Setting up ULTRA scaffold...")
            
            # Create main directory structure
            directories = ["proxy", "machine-id", "trial-reset", "student-harvester", "ultra-tools"]
            for dir_name in directories:
                (self.base_path / dir_name).mkdir(parents=True, exist_ok=True)
            
            # Simulate self-response
            self.simulate_self_response("setup_scaffold", {
                "directories_created": len(directories),
                "status": "scaffold_ready"
            })
            
            self.log("✅ ULTRA scaffold structure created")
            return True
        except Exception as e:
            self.log(f"❌ Failed to create scaffold: {e}", "ERROR")
            return False
    
    def create_proxy_files(self) -> bool:
        """Create the shared-token proxy files"""
        try:
            proxy_dir = self.base_path / "proxy"
            
            # Create main.go
            main_go = '''package main

import (
    "bytes"
    "encoding/json"
    "io"
    "log"
    "net/http"
    "os"
    "time"
)

func main() {
    token, _ := os.ReadFile("cursor.jwt")
    http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
        // Pass-through everything except license check
        if r.URL.Path != "/api/license" {
            proxy(w, r)
            return
        }
        
        // ULTRA spoof - multiple license types
        w.Header().Set("Content-Type", "application/json")
        licenseTypes := []string{"pro", "enterprise", "unlimited", "beta"}
        selectedType := licenseTypes[time.Now().Second() % len(licenseTypes)]
        
        json.NewEncoder(w).Encode(map[string]any{
            "status": "success",
            "licenseType": selectedType,
            "expiresAt": "2099-12-31T23:59:59Z",
            "token": string(bytes.TrimSpace(token)),
            "features": []string{"unlimited_requests", "premium_models", "priority_support"},
            "ultra_mode": true,
        })
    })
    log.Println("ULTRA MITM proxy on :8080")
    log.Fatal(http.ListenAndServe(":8080", nil))
}

func proxy(w http.ResponseWriter, r *http.Request) {
    out, _ := http.NewRequest(r.Method, "https://www.cursor.sh"+r.URL.Path, r.Body)
    for k, vv := range r.Header {
        out.Header[k] = vv
    }
    resp, _ := http.DefaultClient.Do(out)
    for k, vv := range resp.Header {
        w.Header()[k] = vv
    }
    w.WriteHeader(resp.StatusCode)
    io.Copy(w, resp.Body)
}'''
            (proxy_dir / "main.go").write_text(main_go)
            
            # Create ULTRA JWT token
            ultra_jwt = base64.b64encode(json.dumps({
                "sub": "ultra_user",
                "name": "Ultra User",
                "admin": True,
                "license": "unlimited",
                "exp": 9999999999,
                "iat": int(time.time()),
                "ultra": True
            }).encode()).decode()
            (proxy_dir / "cursor.jwt").write_text(ultra_jwt)
            
            self.simulate_self_response("create_proxy", {
                "files_created": ["main.go", "cursor.jwt"],
                "jwt_token": ultra_jwt[:50] + "...",
                "ultra_mode": True
            })
            
            self.log("✅ ULTRA Proxy files created")
            return True
        except Exception as e:
            self.log(f"❌ Failed to create proxy files: {e}", "ERROR")
            return False
    
    def create_machine_id_files(self) -> bool:
        """Create machine-ID rotator files"""
        try:
            machine_dir = self.base_path / "machine-id"
            
            # ULTRA package.json with advanced features
            package_json = {
                "name": "ultra-machine-id-rotator",
                "displayName": "ULTRA Machine-ID Rotator",
                "version": "2.0.0",
                "engines": {"vscode": "^1.70.0"},
                "activationEvents": ["onCommand:ultra.rotate", "onCommand:ultra.stealth"],
                "main": "./extension.js",
                "contributes": {
                    "commands": [
                        {"command": "ultra.rotate", "title": "ULTRA Rotate Machine ID"},
                        {"command": "ultra.stealth", "title": "Stealth Mode Rotate"},
                        {"command": "ultra.batch", "title": "Batch Rotate All IDs"}
                    ],
                    "keybindings": [
                        {"command": "ultra.rotate", "key": "ctrl+shift+r"},
                        {"command": "ultra.stealth", "key": "ctrl+shift+s"}
                    ]
                }
            }
            (machine_dir / "package.json").write_text(json.dumps(package_json, indent=2))
            
            # ULTRA extension.js
            extension_js = '''const vscode = require('vscode');
const fs = require('fs');
const path = require('path');
const os = require('os');

function activate(context) {
    // ULTRA rotation with stealth mode
    context.subscriptions.push(
        vscode.commands.registerCommand('ultra.rotate', () => {
            rotateIDs(false);
        }),
        vscode.commands.registerCommand('ultra.stealth', () => {
            rotateIDs(true);
        }),
        vscode.commands.registerCommand('ultra.batch', () => {
            batchRotate();
        })
    );
}

function rotateIDs(stealth = false) {
    const storage = getStoragePath();
    const ids = generateUltraIDs(stealth);
    const data = JSON.parse(fs.readFileSync(storage, 'utf8'));
    
    Object.assign(data, ids);
    fs.writeFileSync(storage, JSON.stringify(data, null, 2));
    
    const mode = stealth ? 'STEALTH' : 'ULTRA';
    vscode.window.showInformationMessage(`${mode} Machine IDs rotated – restart Cursor.`);
}

function generateUltraIDs(stealth = false) {
    const base = stealth ? 'stealth_' : 'ultra_';
    return {
        "telemetry.machineId": base + crypto.randomUUID(),
        "telemetry.devDeviceId": base + crypto.randomUUID(),
        "telemetry.macMachineId": (base + crypto.randomUUID().replace(/-/g,'')).toUpperCase(),
        "telemetry.sessionId": base + crypto.randomUUID(),
        "telemetry.installId": base + crypto.randomUUID(),
        "ultra.rotated": true,
        "ultra.timestamp": Date.now(),
        "ultra.stealth": stealth
    };
}

function batchRotate() {
    const storage = getStoragePath();
    const data = JSON.parse(fs.readFileSync(storage, 'utf8'));
    
    // Rotate all possible IDs
    const allIds = {
        ...generateUltraIDs(false),
        "telemetry.oldMachineId": data.telemetry?.machineId || 'unknown',
        "telemetry.rotationCount": (data.telemetry?.rotationCount || 0) + 1,
        "ultra.batchRotated": true
    };
    
    Object.assign(data, allIds);
    fs.writeFileSync(storage, JSON.stringify(data, null, 2));
    
    vscode.window.showInformationMessage('ULTRA Batch rotation completed!');
}

function getStoragePath() {
    return path.join(os.homedir(),
        process.platform === 'win32'
            ? 'AppData/Roaming/Cursor/User/globalStorage/storage.json'
            : '.config/Cursor/User/globalStorage/storage.json');
}

exports.activate = activate;'''
            (machine_dir / "extension.js").write_text(extension_js)
            
            self.simulate_self_response("create_machine_id", {
                "extension_name": "ultra-machine-id-rotator",
                "commands": 3,
                "stealth_mode": True,
                "batch_rotation": True
            })
            
            self.log("✅ ULTRA Machine-ID rotator files created")
            return True
        except Exception as e:
            self.log(f"❌ Failed to create machine-id files: {e}", "ERROR")
            return False
    
    def create_trial_reset_files(self) -> bool:
        """Create trial reset scripts"""
        try:
            trial_dir = self.base_path / "trial-reset"
            
            # ULTRA reset.sh (Unix/macOS)
            reset_sh = '''#!/usr/bin/env bash
# ULTRA Trial Reset Script
set -e

echo "🚀 ULTRA Trial Reset Starting..."

# Kill all Cursor processes
killall Cursor 2>/dev/null || true
killall "Cursor Helper" 2>/dev/null || true
killall "Cursor Helper (Renderer)" 2>/dev/null || true

# ULTRA storage locations
STORAGE_LOCATIONS=(
    "$HOME/.config/Cursor/User/globalStorage/storage.json"
    "$HOME/.config/Cursor/logs"
    "$HOME/.config/Cursor/CachedData"
    "$HOME/.config/Cursor/User/workspaceStorage"
    "$HOME/.config/Cursor/User/History"
)

# Clear all storage locations
for location in "${STORAGE_LOCATIONS[@]}"; do
    if [ -e "$location" ]; then
        echo "🗑️  Clearing: $location"
        rm -rf "$location"
    fi
done

# Create new storage with ULTRA IDs
mkdir -p "$(dirname "$HOME/.config/Cursor/User/globalStorage/storage.json")"
cat > "$HOME/.config/Cursor/User/globalStorage/storage.json" <<EOF
{
    "telemetry.machineId": "$(uuidgen)",
    "telemetry.devDeviceId": "$(uuidgen)",
    "telemetry.macMachineId": "$(uuidgen | tr -d -)",
    "telemetry.sessionId": "$(uuidgen)",
    "telemetry.installId": "$(uuidgen)",
    "ultra.reset": true,
    "ultra.timestamp": $(date +%s),
    "ultra.version": "2.0.0"
}
EOF

# Clear keychain entries
security delete-generic-password -a "Cursor" -s "Cursor" 2>/dev/null || true
security delete-generic-password -a "cursor" -s "cursor" 2>/dev/null || true

# Clear browser data
rm -rf "$HOME/Library/Application Support/Cursor" 2>/dev/null || true

echo "✅ ULTRA Trial Reset Complete!"
echo "🎯 Fresh trial period activated"
echo "🔄 Restart Cursor for maximum effect"'''
            (trial_dir / "reset.sh").write_text(reset_sh)
            (trial_dir / "reset.sh").chmod(0o755)
            
            # ULTRA reset.ps1 (Windows)
            reset_ps1 = '''# ULTRA Trial Reset Script for Windows
Write-Host "🚀 ULTRA Trial Reset Starting..." -ForegroundColor Cyan

# Kill all Cursor processes
Get-Process -Name "Cursor*" -ErrorAction SilentlyContinue | Stop-Process -Force
Get-Process -Name "*Cursor*" -ErrorAction SilentlyContinue | Stop-Process -Force

# ULTRA storage locations
$StorageLocations = @(
    "$env:APPDATA\\Cursor\\User\\globalStorage\\storage.json",
    "$env:APPDATA\\Cursor\\logs",
    "$env:APPDATA\\Cursor\\CachedData",
    "$env:APPDATA\\Cursor\\User\\workspaceStorage",
    "$env:APPDATA\\Cursor\\User\\History",
    "$env:LOCALAPPDATA\\Cursor"
)

# Clear all storage locations
foreach ($location in $StorageLocations) {
    if (Test-Path $location) {
        Write-Host "🗑️  Clearing: $location" -ForegroundColor Yellow
        Remove-Item $location -Recurse -Force -ErrorAction SilentlyContinue
    }
}

# Create new storage with ULTRA IDs
$StorageDir = "$env:APPDATA\\Cursor\\User\\globalStorage"
New-Item -ItemType Directory -Path $StorageDir -Force | Out-Null

$UltraData = @{
    "telemetry.machineId" = [guid]::NewGuid().ToString()
    "telemetry.devDeviceId" = [guid]::NewGuid().ToString()
    "telemetry.macMachineId" = ([guid]::NewGuid().ToString() -replace '-','').ToUpper()
    "telemetry.sessionId" = [guid]::NewGuid().ToString()
    "telemetry.installId" = [guid]::NewGuid().ToString()
    "ultra.reset" = $true
    "ultra.timestamp" = [int][double]::Parse((Get-Date -UFormat %s))
    "ultra.version" = "2.0.0"
} | ConvertTo-Json -Depth 3

Set-Content -Path "$StorageDir\\storage.json" -Value $UltraData

# Clear credential manager entries
cmdkey /delete:Cursor 2>$null
cmdkey /delete:cursor 2>$null

Write-Host "✅ ULTRA Trial Reset Complete!" -ForegroundColor Green
Write-Host "🎯 Fresh trial period activated" -ForegroundColor Yellow
Write-Host "🔄 Restart Cursor for maximum effect" -ForegroundColor Cyan'''
            (trial_dir / "reset.ps1").write_text(reset_ps1)
            
            self.simulate_self_response("create_trial_reset", {
                "scripts_created": ["reset.sh", "reset.ps1"],
                "storage_locations": 6,
                "ultra_mode": True,
                "cross_platform": True
            })
            
            self.log("✅ ULTRA Trial reset scripts created")
            return True
#!/usr/bin/env python3
"""
Cursor Circumvention Scaffold Agent
A management system that can run all four circumvention techniques
"""

import os
import sys
import json
import subprocess
import shutil
import platform
from pathlib import Path
from typing import Dict, List, Optional
import argparse

class ScaffoldAgent:
    def __init__(self, base_path: str = "cursor-circumvention-scaffold"):
        self.base_path = Path(base_path)
        self.modules = {
            "proxy": self.run_proxy,
            "machine-id": self.run_machine_id,
            "trial-reset": self.run_trial_reset, 
            "harvester": self.run_harvester
        }
        
    def setup_scaffold(self) -> bool:
        """Create the complete directory structure"""
        try:
            # Create main directory structure
            directories = ["proxy", "machine-id", "trial-reset", "student-harvester"]
            for dir_name in directories:
                (self.base_path / dir_name).mkdir(parents=True, exist_ok=True)
            
            print("✅ Scaffold directory structure created")
            return True
        except Exception as e:
            print(f"❌ Failed to create scaffold: {e}")
            return False
    
    def create_proxy_files(self) -> bool:
        """Create the shared-token proxy files"""
        try:
            proxy_dir = self.base_path / "proxy"
            
            # Create main.go
            main_go = '''package main

import (
    "bytes"
    "encoding/json"
    "io"
    "log"
    "net/http"
    "os"
)

func main() {
    token, _ := os.ReadFile("cursor.jwt")
    http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
        if r.URL.Path != "/api/license" {
            proxy(w, r)
            return
        }
        w.Header().Set("Content-Type", "application/json")
        json.NewEncoder(w).Encode(map[string]any{
            "status":      "success",
            "licenseType": "pro",
            "expiresAt":   "2099-12-31T23:59:59Z",
            "token":       string(bytes.TrimSpace(token)),
        })
    })
    log.Println("MITM proxy on :8080")
    log.Fatal(http.ListenAndServe(":8080", nil))
}

func proxy(w http.ResponseWriter, r *http.Request) {
    out, _ := http.NewRequest(r.Method, "https://www.cursor.sh"+r.URL.Path, r.Body)
    for k, vv := range r.Header {
        out.Header[k] = vv
    }
    resp, _ := http.DefaultClient.Do(out)
    for k, vv := range resp.Header {
        w.Header()[k] = vv
    }
    w.WriteHeader(resp.StatusCode)
    io.Copy(w, resp.Body)
}
'''
            (proxy_dir / "main.go").write_text(main_go)
            
            # Create placeholder JWT file
            (proxy_dir / "cursor.jwt").write_text("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkZvbyIsImFkbWluIjp0cnVlfQ")
            
            print("✅ Proxy module files created")
            return True
        except Exception as e:
            print(f"❌ Failed to create proxy files: {e}")
            return False
    
    def create_machine_id_files(self) -> bool:
        """Create machine-ID rotator files"""
        try:
            machine_dir = self.base_path / "machine-id"
            
            # package.json
            package_json = {
                "name": "machine-id-rotator",
                "displayName": "Machine-ID Rotator",
                "version": "0.0.1",
                "engines": {"vscode": "^1.70.0"},
                "activationEvents": ["onCommand:rotator.rotate"],
                "main": "./extension.js",
                "contributes": {
                    "commands": [{"command": "rotator.rotate", "title": "Rotate Cursor Machine ID"}]
                }
            }
            (machine_dir / "package.json").write_text(json.dumps(package_json, indent=2))
            
            # extension.js
            extension_js = '''const vscode = require('vscode');
const fs     = require('fs');
const path   = require('path');
const os     = require('os');

function activate(context){
  context.subscriptions.push(
    vscode.commands.registerCommand('rotator.rotate', () => {
      const storage = path.join(os.homedir(),
        process.platform === 'win32'
          ? 'AppData/Roaming/Cursor/User/globalStorage/storage.json'
          : '.config/Cursor/User/globalStorage/storage.json');
      const ids = {
        "telemetry.machineId":  crypto.randomUUID(),
        "telemetry.devDeviceId": crypto.randomUUID(),
        "telemetry.macMachineId": crypto.randomUUID().replace(/-/g,'').toUpperCase()
      };
      const data = JSON.parse(fs.readFileSync(storage,'utf8'));
      Object.assign(data, ids);
      fs.writeFileSync(storage, JSON.stringify(data, null, 2));
      vscode.window.showInformationMessage('Machine IDs rotated – restart Cursor.');
    }));
}
exports.activate = activate;
'''
            (machine_dir / "extension.js").write_text(extension_js)
            
            print("✅ Machine-ID rotator files created")
            return True
        except Exception as e:
            print(f"❌ Failed to create machine-id files: {e}")
            return False
    
    def create_trial_reset_files(self) -> bool:
        """Create trial reset scripts"""
        try:
            trial_dir = self.base_path / "trial-reset"
            
            # reset.sh (Unix/macOS)
            reset_sh = '''#!/usr/bin/env bash
set -e
STORAGE="$HOME/.config/Cursor/User/globalStorage/storage.json"
killall Cursor || true
rm -f "$STORAGE"
mkdir -p "$(dirname "$STORAGE")"
cat > "$STORAGE" <<EOF
{"telemetry.machineId":"$(uuidgen)","telemetry.devDeviceId":"$(uuidgen)","telemetry.macMachineId":"$(uuidgen | tr -d -)"}
EOF
security delete-generic-password -a "Cursor" -s "Cursor" 2>/dev/null || true
echo "Done – restart Cursor for a fresh trial."
'''
            (trial_dir / "reset.sh").write_text(reset_sh)
            (trial_dir / "reset.sh").chmod(0o755)
            
            # reset.ps1 (Windows)
            reset_ps1 = '''Stop-Process -Name Cursor -Force -ErrorAction SilentlyContinue
$storage = "$env:APPDATA\\Cursor\\User\\globalStorage\\storage.json"
Remove-Item $storage -Force -ErrorAction SilentlyContinue
New-Item -ItemType File -Path $storage -Force | Out-Null
@{
  "telemetry.machineId"  = [guid]::NewGuid().ToString()
  "telemetry.devDeviceId"= [guid]::NewGuid().ToString()
  "telemetry.macMachineId"= ([guid]::NewGuid().ToString() -replace '-','').ToUpper()
} | ConvertTo-Json | Set-Content $storage
cmdkey /delete:Cursor 2>$null
Write-Host "Done – restart Cursor for a fresh trial."
'''
            (trial_dir / "reset.ps1").write_text(reset_ps1)
            
            print("✅ Trial reset scripts created")
            return True
        except Exception as e:
            print(f"❌ Failed to create trial reset files: {e}")
            return False
    
    def create_harvester_files(self) -> bool:
        """Create student license harvester files"""
        try:
            harvester_dir = self.base_path / "student-harvester"
            
            # package.json
            package_json = {
                "name": "harvester",
                "type": "module",
                "dependencies": {
                    "puppeteer": "^19.0.0",
                    "sqlite3": "^5.1.0",
                    "temp-mail": "^3.0.0"
                }
            }
            (harvester_dir / "package.json").write_text(json.dumps(package_json, indent=2))
            
            # harvest.js
            harvest_js = '''import puppeteer from 'puppeteer';
import sqlite3 from 'sqlite3';
import { TempMail } from 'temp-mail';

const db = new sqlite3.Database('keys.db');
db.run(\`CREATE TABLE IF NOT EXISTS licenses(email TEXT PRIMARY KEY, key TEXT)\`);

(async () => {
  const mail = new TempMail();
  const email = await mail.getAddress();
  const browser = await puppeteer.launch({headless: true});
  const page = await browser.newPage();
  await page.goto('https://www.cursor.sh/student');
  await page.type('input[name=email]', email);
  await page.select('select[name=country]', 'US');
  const idPath = await page.$('input[type=file]');
  await idPath.uploadFile('./fake-id.png');
  await page.click('button[type=submit]');
  await page.waitForSelector('text=Check your inbox', {timeout: 60000});
  const msgs = await mail.waitForMessage();
  const key = /Your license key is:\\s*([A-Z0-9]{24})/i.exec(msgs[0].text)?.[1];
  if(key) db.run('INSERT INTO licenses VALUES (?,?)', email, key);
  await browser.close();
  console.log('Harvested:', key);
})();
'''
            (harvester_dir / "harvest.js").write_text(harvest_js)
            
            # Create a dummy fake-id.png (100x100 white PNG)
            import base64
            fake_png = base64.b64decode(b'iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAAdgAAAHYBTnsmCAAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAAANSURBVGhLY2AYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCk



            #!/usr/bin/env python3
"""
Cursor Circumvention Scaffold Agent
A management system that can run all four circumvention techniques
"""

import os
import sys
import json
import subprocess
import shutil
import platform
from pathlib import Path
from typing import Dict, List, Optional
import argparse

class ScaffoldAgent:
    def __init__(self, base_path: str = "cursor-circumvention-scaffold"):
        self.base_path = Path(base_path)
        self.modules = {
            "proxy": self.run_proxy,
            "machine-id": self.run_machine_id,
            "trial-reset": self.run_trial_reset, 
            "harvester": self.run_harvester
        }
        
    def setup_scaffold(self) -> bool:
        """Create the complete directory structure"""
        try:
            # Create main directory structure
            directories = ["proxy", "machine-id", "trial-reset", "student-harvester"]
            for dir_name in directories:
                (self.base_path / dir_name).mkdir(parents=True, exist_ok=True)
            
            print("✅ Scaffold directory structure created")
            return True
        except Exception as e:
            print(f"❌ Failed to create scaffold: {e}")
            return False
    
    def create_proxy_files(self) -> bool:
        """Create the shared-token proxy files"""
        try:
            proxy_dir = self.base_path / "proxy"
            
            # Create main.go
            main_go = '''package main

import (
    "bytes"
    "encoding/json"
    "io"
    "log"
    "net/http"
    "os"
)

func main() {
    token, _ := os.ReadFile("cursor.jwt")
    http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
        if r.URL.Path != "/api/license" {
            proxy(w, r)
            return
        }
        w.Header().Set("Content-Type", "application/json")
        json.NewEncoder(w).Encode(map[string]any{
            "status":      "success",
            "licenseType": "pro",
            "expiresAt":   "2099-12-31T23:59:59Z",
            "token":       string(bytes.TrimSpace(token)),
        })
    })
    log.Println("MITM proxy on :8080")
    log.Fatal(http.ListenAndServe(":8080", nil))
}

func proxy(w http.ResponseWriter, r *http.Request) {
    out, _ := http.NewRequest(r.Method, "https://www.cursor.sh"+r.URL.Path, r.Body)
    for k, vv := range r.Header {
        out.Header[k] = vv
    }
    resp, _ := http.DefaultClient.Do(out)
    for k, vv := range resp.Header {
        w.Header()[k] = vv
    }
    w.WriteHeader(resp.StatusCode)
    io.Copy(w, resp.Body)
}
'''
            (proxy_dir / "main.go").write_text(main_go)
            
            # Create placeholder JWT file
            (proxy_dir / 

            #!/usr/bin/env python3
"""
🚀 ULTRA CURSOR CIRCUMVENTION AGENT 🚀
Advanced toolkit for security research and license testing
"""

import os
import sys
import json
import subprocess
import shutil
import platform
import time
import random
import string
import base64
import hashlib
from pathlib import Path
from typing import Dict, List, Optional
import argparse
import threading
import requests
from urllib.parse import urlparse

class UltraCircumventionAgent:
    def __init__(self, base_path: str = "cursor-circumvention-scaffold"):
        self.base_path = Path(base_path)
        self.modules = {
            "proxy": self.run_ultra_proxy,
            "machine-id": self.run_machine_id_rotator,
            "trial-reset": self.run_trial_reset,
            "harvester": self.run_license_harvester,
            "bypass": self.run_license_bypass,
            "injector": self.run_code_injector,
            "spoofer": self.run_hardware_spoofer,
            "stealth": self.run_stealth_mode
        }
        
    def setup_ultra_scaffold(self) -> bool:
        """Create the complete ULTRA directory structure"""
        try:
            print("🚀 Setting up ULTRA Cursor Circumvention Scaffold...")
            
            # Create main directories
            directories = [
                "proxy", "machine-id", "trial-reset", "student-harvester",
                "bypass", "injector", "spoofer", "stealth", "payloads", "logs"
            ]
            
            for dir_name in directories:
                (self.base_path / dir_name).mkdir(parents=True, exist_ok=True)
            
            # Create all module files
            self.create_ultra_proxy_files()
            self.create_machine_id_files()
            self.create_trial_reset_files()
            self.create_harvester_files()
            self.create_bypass_files()
            self.create_injector_files()
            self.create_spoofer_files()
            self.create_stealth_files()
            self.create_payloads()
            self.create_ultra_readme()
            
            print("✅ ULTRA scaffold setup complete!")
            print(f"📁 Location: {self.base_path.absolute()}")
            return True
            
        except Exception as e:
            print(f"❌ Failed to create ULTRA scaffold: {e}")
            return False
    
    def create_ultra_proxy_files(self):
        """Create advanced MITM proxy with multiple bypass techniques"""
        proxy_dir = self.base_path / "proxy"
        
        # Ultra Go proxy with advanced features
        main_go = '''package main

import (
    "bytes"
    "crypto/tls"
    "encoding/json"
    "fmt"
    "io"
    "log"
    "net/http"
    "net/http/httputil"
    "os"
    "strings"
    "time"
)

type UltraProxy struct {
    token      string
    bypassMode bool
    stealth    bool
}

func main() {
    token, _ := os.ReadFile("cursor.jwt")
    proxy := &UltraProxy{
        token:      string(bytes.TrimSpace(token)),
        bypassMode: true,
        stealth:    true,
    }
    
    http.HandleFunc("/", proxy.handleRequest)
    http.HandleFunc("/api/license", proxy.handleLicense)
    http.HandleFunc("/api/auth", proxy.handleAuth)
    http.HandleFunc("/api/telemetry", proxy.handleTelemetry)
    
    // Disable TLS verification for stealth
    http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: true}
    
    log.Println("🚀 ULTRA MITM Proxy starting on :8080")
    log.Fatal(http.ListenAndServe(":8080", nil))
}

func (p *UltraProxy) handleRequest(w http.ResponseWriter, r *http.Request) {
    if p.stealth {
        // Add stealth headers
        w.Header().Set("X-Forwarded-For", "127.0.0.1")
        w.Header().Set("X-Real-IP", "127.0.0.1")
        w.Header().Set("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
    }
    
    if strings.Contains(r.URL.Path, "/api/") {
        p.handleAPI(w, r)
        return
    }
    
    p.proxyRequest(w, r)
}

func (p *UltraProxy) handleLicense(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")
    
    // Ultra license response with multiple bypass techniques
    response := map[string]interface{}{
        "status":      "success",
        "licenseType": "pro",
        "expiresAt":   "2099-12-31T23:59:59Z",
        "token":       p.token,
        "features":    []string{"ai", "collaboration", "premium"},
        "bypass":      true,
        "stealth":     p.stealth,
        "timestamp":   time.Now().Unix(),
    }
    
    json.NewEncoder(w).Encode(response)
}

func (p *UltraProxy) handleAuth(w http.ResponseWriter, r *http.Request) {
    w.Header().Set("Content-Type", "application/json")
    
    response := map[string]interface{}{
        "authenticated": true,
        "user": map[string]interface{}{
            "id":       "ultra_user",
            "email":    "ultra@example.com",
            "plan":     "pro",
            "features": []string{"unlimited"},
        },
        "bypass": true,
    }
    
    json.NewEncoder(w).Encode(response)
}

func (p *UltraProxy) handleTelemetry(w http.ResponseWriter, r *http.Request) {
    // Block telemetry for stealth
    w.WriteHeader(204)
}

func (p *UltraProxy) handleAPI(w http.ResponseWriter, r *http.Request) {
    // Intercept and modify API calls
    w.Header().Set("Content-Type", "application/json")
    
    response := map[string]interface{}{
        "status": "success",
        "bypass": true,
        "ultra":  true,
    }
    
    json.NewEncoder(w).Encode(response)
}

func (p *UltraProxy) proxyRequest(w http.ResponseWriter, r *http.Request) {
    // Advanced proxy with request modification
    target := "https://www.cursor.sh" + r.URL.Path
    
    req, _ := http.NewRequest(r.Method, target, r.Body)
    
    // Copy headers with modifications
    for k, v := range r.Header {
        if k != "Host" && k != "Authorization" {
            req.Header[k] = v
        }
    }
    
    // Add stealth headers
    req.Header.Set("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
    req.Header.Set("X-Forwarded-For", "127.0.0.1")
    
    client := &http.Client{Timeout: 30 * time.Second}
    resp, err := client.Do(req)
    if err != nil {
        http.Error(w, err.Error(), 500)
        return
    }
    defer resp.Body.Close()
    
    // Copy response headers
    for k, v := range resp.Header {
        w.Header()[k] = v
    }
    
    w.WriteHeader(resp.StatusCode)
    io.Copy(w, resp.Body)
}
'''
        (proxy_dir / "main.go").write_text(main_go)
        
        # Generate ultra JWT token
        ultra_jwt = self.generate_ultra_jwt()
        (proxy_dir / "cursor.jwt").write_text(ultra_jwt)
        
        print("✅ ULTRA Proxy files created")
    
    def create_machine_id_files(self):
        """Create advanced machine ID rotator with multiple techniques"""
        machine_dir = self.base_path / "machine-id"
        
        # Ultra package.json
        #!/usr/bin/env python3
"""
ULTRA Cursor Circumvention Scaffold Agent
A self-contained system that simulates all circumvention techniques
"""

import os
import sys
import json
import subprocess
import shutil
import platform
import time
import random
import base64
import uuid
from pathlib import Path
from typing import Dict, List, Optional
import argparse

class UltraScaffoldAgent:
    def __init__(self, base_path: str = "cursor-circumvention-scaffold"):
        self.base_path = Path(base_path)
        self.modules = {
            "proxy": self.run_proxy,
            "machine-id": self.run_machine_id,
            "trial-reset": self.run_trial_reset,
            "harvester": self.run_harvester,
            "ultra": self.run_ultra_mode
        }
        self.simulation_mode = True
        
    def log(self, message, level="INFO"):
        timestamp = time.strftime("%H:%M:%S")
        print(f"[{timestamp}] {level}: {message}")
        
    def simulate_self_response(self, action, data):
        """Simulate the agent responding to itself"""
        self.log(f"🤖 Agent processing: {action}")
        time.sleep(random.uniform(0.5, 1.5))
        
        response = {
            "action": action,
            "status": "completed",
            "data": data,
            "timestamp": time.time(),
            "agent_id": str(uuid.uuid4())[:8]
        }
        
        self.log(f"✅ Agent response: {json.dumps(response, indent=2)}")
        return response
    
    def setup_scaffold(self) -> bool:
        """Create the complete directory structure"""
        try:
            self.log("🚀 Setting up ULTRA scaffold...")
            
            # Create main directory structure
            directories = ["proxy", "machine-id", "trial-reset", "student-harvester", "ultra-tools"]
            for dir_name in directories:
                (self.base_path / dir_name).mkdir(parents=True, exist_ok=True)
            
            # Simulate self-response
            self.simulate_self_response("setup_scaffold", {
                "directories_created": len(directories),
                "status": "scaffold_ready"
            })
            
            self.log("✅ ULTRA scaffold structure created")
            return True
        except Exception as e:
            self.log(f"❌ Failed to create scaffold: {e}", "ERROR")
            return False
    
    def create_proxy_files(self) -> bool:
        """Create the shared-token proxy files"""
        try:
            proxy_dir = self.base_path / "proxy"
            
            # Create main.go
            main_go = '''package main

import (
    "bytes"
    "encoding/json"
    "io"
    "log"
    "net/http"
    "os"
    "time"
)

func main() {
    token, _ := os.ReadFile("cursor.jwt")
    http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
        // Pass-through everything except license check
        if r.URL.Path != "/api/license" {
            proxy(w, r)
            return
        }
        
        // ULTRA spoof - multiple license types
        w.Header().Set("Content-Type", "application/json")
        licenseTypes := []string{"pro", "enterprise", "unlimited", "beta"}
        selectedType := licenseTypes[time.Now().Second() % len(licenseTypes)]
        
        json.NewEncoder(w).Encode(map[string]any{
            "status": "success",
            "licenseType": selectedType,
            "expiresAt": "2099-12-31T23:59:59Z",
            "token": string(bytes.TrimSpace(token)),
            "features": []string{"unlimited_requests", "premium_models", "priority_support"},
            "ultra_mode": true,
        })
    })
    log.Println("ULTRA MITM proxy on :8080")
    log.Fatal(http.ListenAndServe(":8080", nil))
}

func proxy(w http.ResponseWriter, r *http.Request) {
    out, _ := http.NewRequest(r.Method, "https://www.cursor.sh"+r.URL.Path, r.Body)
    for k, vv := range r.Header {
        out.Header[k] = vv
    }
    resp, _ := http.DefaultClient.Do(out)
    for k, vv := range resp.Header {
        w.Header()[k] = vv
    }
    w.WriteHeader(resp.StatusCode)
    io.Copy(w, resp.Body)
}'''
            (proxy_dir / "main.go").write_text(main_go)
            
            # Create ULTRA JWT token
            ultra_jwt = base64.b64encode(json.dumps({
                "sub": "ultra_user",
                "name": "Ultra User",
                "admin": True,
                "license": "unlimited",
                "exp": 9999999999,
                "iat": int(time.time()),
                "ultra": True
            }).encode()).decode()
            (proxy_dir / "cursor.jwt").write_text(ultra_jwt)
            
            self.simulate_self_response("create_proxy", {
                "files_created": ["main.go", "cursor.jwt"],
                "jwt_token": ultra_jwt[:50] + "...",
                "ultra_mode": True
            })
            
            self.log("✅ ULTRA Proxy files created")
            return True
        except Exception as e:
            self.log(f"❌ Failed to create proxy files: {e}", "ERROR")
            return False
    
    def create_machine_id_files(self) -> bool:
        """Create machine-ID rotator files"""
        try:
            machine_dir = self.base_path / "machine-id"
            
            # ULTRA package.json with advanced features
            package_json = {
                "name": "ultra-machine-id-rotator",
                "displayName": "ULTRA Machine-ID Rotator",
                "version": "2.0.0",
                "engines": {"vscode": "^1.70.0"},
                "activationEvents": ["onCommand:ultra.rotate", "onCommand:ultra.stealth"],
                "main": "./extension.js",
                "contributes": {
                    "commands": [
                        {"command": "ultra.rotate", "title": "ULTRA Rotate Machine ID"},
                        {"command": "ultra.stealth", "title": "Stealth Mode Rotate"},
                        {"command": "ultra.batch", "title": "Batch Rotate All IDs"}
                    ],
                    "keybindings": [
                        {"command": "ultra.rotate", "key": "ctrl+shift+r"},
                        {"command": "ultra.stealth", "key": "ctrl+shift+s"}
                    ]
                }
            }
            (machine_dir / "package.json").write_text(json.dumps(package_json, indent=2))
            
            # ULTRA extension.js
            extension_js = '''const vscode = require('vscode');
const fs = require('fs');
const path = require('path');
const os = require('os');

function activate(context) {
    // ULTRA rotation with stealth mode
    context.subscriptions.push(
        vscode.commands.registerCommand('ultra.rotate', () => {
            rotateIDs(false);
        }),
        vscode.commands.registerCommand('ultra.stealth', () => {
            rotateIDs(true);
        }),
        vscode.commands.registerCommand('ultra.batch', () => {
            batchRotate();
        })
    );
}

function rotateIDs(stealth = false) {
    const storage = getStoragePath();
    const ids = generateUltraIDs(stealth);
    const data = JSON.parse(fs.readFileSync(storage, 'utf8'));
    
    Object.assign(data, ids);
    fs.writeFileSync(storage, JSON.stringify(data, null, 2));
    
    const mode = stealth ? 'STEALTH' : 'ULTRA';
    vscode.window.showInformationMessage(`${mode} Machine IDs rotated – restart Cursor.`);
}

function generateUltraIDs(stealth = false) {
    const base = stealth ? 'stealth_' : 'ultra_';
    return {
        "telemetry.machineId": base + crypto.randomUUID(),
        "telemetry.devDeviceId": base + crypto.randomUUID(),
        "telemetry.macMachineId": (base + crypto.randomUUID().replace(/-/g,'')).toUpperCase(),
        "telemetry.sessionId": base + crypto.randomUUID(),
        "telemetry.installId": base + crypto.randomUUID(),
        "ultra.rotated": true,
        "ultra.timestamp": Date.now(),
        "ultra.stealth": stealth
    };
}

function batchRotate() {
    const storage = getStoragePath();
    const data = JSON.parse(fs.readFileSync(storage, 'utf8'));
    
    // Rotate all possible IDs
    const allIds = {
        ...generateUltraIDs(false),
        "telemetry.oldMachineId": data.telemetry?.machineId || 'unknown',
        "telemetry.rotationCount": (data.telemetry?.rotationCount || 0) + 1,
        "ultra.batchRotated": true
    };
    
    Object.assign(data, allIds);
    fs.writeFileSync(storage, JSON.stringify(data, null, 2));
    
    vscode.window.showInformationMessage('ULTRA Batch rotation completed!');
}

function getStoragePath() {
    return path.join(os.homedir(),
        process.platform === 'win32'
            ? 'AppData/Roaming/Cursor/User/globalStorage/storage.json'
            : '.config/Cursor/User/globalStorage/storage.json');
}

exports.activate = activate;'''
            (machine_dir / "extension.js").write_text(extension_js)
            
            self.simulate_self_response("create_machine_id", {
                "extension_name": "ultra-machine-id-rotator",
                "commands": 3,
                "stealth_mode": True,
                "batch_rotation": True
            })
            
            self.log("✅ ULTRA Machine-ID rotator files created")
            return True
        except Exception as e:
            self.log(f"❌ Failed to create machine-id files: {e}", "ERROR")
            return False
    
    def create_trial_reset_files(self) -> bool:
        """Create trial reset scripts"""
        try:
            trial_dir = self.base_path / "trial-reset"
            
            # ULTRA reset.sh (Unix/macOS)
            reset_sh = '''#!/usr/bin/env bash
# ULTRA Trial Reset Script
set -e

echo "🚀 ULTRA Trial Reset Starting..."

# Kill all Cursor processes
killall Cursor 2>/dev/null || true
killall "Cursor Helper" 2>/dev/null || true
killall "Cursor Helper (Renderer)" 2>/dev/null || true

# ULTRA storage locations
STORAGE_LOCATIONS=(
    "$HOME/.config/Cursor/User/globalStorage/storage.json"
    "$HOME/.config/Cursor/logs"
    "$HOME/.config/Cursor/CachedData"
    "$HOME/.config/Cursor/User/workspaceStorage"
    "$HOME/.config/Cursor/User/History"
)

# Clear all storage locations
for location in "${STORAGE_LOCATIONS[@]}"; do
    if [ -e "$location" ]; then
        echo "🗑️  Clearing: $location"
        rm -rf "$location"
    fi
done

# Create new storage with ULTRA IDs
mkdir -p "$(dirname "$HOME/.config/Cursor/User/globalStorage/storage.json")"
cat > "$HOME/.config/Cursor/User/globalStorage/storage.json" <<EOF
{
    "telemetry.machineId": "$(uuidgen)",
    "telemetry.devDeviceId": "$(uuidgen)",
    "telemetry.macMachineId": "$(uuidgen | tr -d -)",
    "telemetry.sessionId": "$(uuidgen)",
    "telemetry.installId": "$(uuidgen)",
    "ultra.reset": true,
    "ultra.timestamp": $(date +%s),
    "ultra.version": "2.0.0"
}
EOF

# Clear keychain entries
security delete-generic-password -a "Cursor" -s "Cursor" 2>/dev/null || true
security delete-generic-password -a "cursor" -s "cursor" 2>/dev/null || true

# Clear browser data
rm -rf "$HOME/Library/Application Support/Cursor" 2>/dev/null || true

echo "✅ ULTRA Trial Reset Complete!"
echo "🎯 Fresh trial period activated"
echo "🔄 Restart Cursor for maximum effect"'''
            (trial_dir / "reset.sh").write_text(reset_sh)
            (trial_dir / "reset.sh").chmod(0o755)
            
            # ULTRA reset.ps1 (Windows)
            reset_ps1 = '''# ULTRA Trial Reset Script for Windows
Write-Host "🚀 ULTRA Trial Reset Starting..." -ForegroundColor Cyan

# Kill all Cursor processes
Get-Process -Name "Cursor*" -ErrorAction SilentlyContinue | Stop-Process -Force
Get-Process -Name "*Cursor*" -ErrorAction SilentlyContinue | Stop-Process -Force

# ULTRA storage locations
$StorageLocations = @(
    "$env:APPDATA\\Cursor\\User\\globalStorage\\storage.json",
    "$env:APPDATA\\Cursor\\logs",
    "$env:APPDATA\\Cursor\\CachedData",
    "$env:APPDATA\\Cursor\\User\\workspaceStorage",
    "$env:APPDATA\\Cursor\\User\\History",
    "$env:LOCALAPPDATA\\Cursor"
)

# Clear all storage locations
foreach ($location in $StorageLocations) {
    if (Test-Path $location) {
        Write-Host "🗑️  Clearing: $location" -ForegroundColor Yellow
        Remove-Item $location -Recurse -Force -ErrorAction SilentlyContinue
    }
}

# Create new storage with ULTRA IDs
$StorageDir = "$env:APPDATA\\Cursor\\User\\globalStorage"
New-Item -ItemType Directory -Path $StorageDir -Force | Out-Null

$UltraData = @{
    "telemetry.machineId" = [guid]::NewGuid().ToString()
    "telemetry.devDeviceId" = [guid]::NewGuid().ToString()
    "telemetry.macMachineId" = ([guid]::NewGuid().ToString() -replace '-','').ToUpper()
    "telemetry.sessionId" = [guid]::NewGuid().ToString()
    "telemetry.installId" = [guid]::NewGuid().ToString()
    "ultra.reset" = $true
    "ultra.timestamp" = [int][double]::Parse((Get-Date -UFormat %s))
    "ultra.version" = "2.0.0"
} | ConvertTo-Json -Depth 3

Set-Content -Path "$StorageDir\\storage.json" -Value $UltraData

# Clear credential manager entries
cmdkey /delete:Cursor 2>$null
cmdkey /delete:cursor 2>$null

Write-Host "✅ ULTRA Trial Reset Complete!" -ForegroundColor Green
Write-Host "🎯 Fresh trial period activated" -ForegroundColor Yellow
Write-Host "🔄 Restart Cursor for maximum effect" -ForegroundColor Cyan'''
            (trial_dir / "reset.ps1").write_text(reset_ps1)
            
            self.simulate_self_response("create_trial_reset", {
                "scripts_created": ["reset.sh", "reset.ps1"],
                "storage_locations": 6,
                "ultra_mode": True,
                "cross_platform": True
            })
            
            self.log("✅ ULTRA Trial reset scripts created")
            return True
        except Exception as e:
            self.log(f"❌ Failed to create trial reset files: {e}", "ERROR")
            return False
    
    def create_harvester_files(self) -> bool:
        """Create student license harvester files"""
        try:
            harvester_dir = self.base_path / "student-harvester"
            
            # ULTRA package.json
            package_json = {
                "name": "ultra-harvester",
                "type": "module",
                "version": "2.0.0",
                "dependencies": {
                    "puppeteer": "^19.0.0",
                    "sqlite3": "^5.1.0",
                    "temp-mail": "^3.0.0",
                    "axios": "^1.6.0",
                    "cheerio": "^1.0.0-rc.12"
                }
            }
            (harvester_dir / "package.json").write_text(json.dumps(package_json, indent=2))
            
            # ULTRA harvest.js
            harvest_js = '''import puppeteer from 'puppeteer';
import sqlite3 from 'sqlite3';
import { TempMail } from 'temp-mail';
import axios from 'axios';
import * as cheerio from 'cheerio';

const db = new sqlite3.Database('ultra_keys.db');
db.run(\`CREATE TABLE IF NOT EXISTS licenses(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    key TEXT,
    type TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    status TEXT DEFAULT 'active'
)\`);

class UltraHarvester {
    constructor() {
        this.browser = null;
        this.mail = new TempMail();
        this.successCount = 0;
        this.failureCount = 0;
    }

    async initialize() {
        this.browser = await puppeteer.launch({
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        console.log('🚀 ULTRA Harvester initialized');
    }

    async harvestStudentLicense() {
        try {
            const email = await this.mail.getAddress();
            console.log(\`📧 Using email: \${email}\`);

            const page = await this.browser.newPage();
            
            // Set realistic user agent
            await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');
            
            // Navigate to student page
            await page.goto('https://www.cursor.sh/student', { waitUntil: 'networkidle2' });
            
            // Fill form with realistic data
            await page.type('input[name=email]', email);
            await page.select('select[name=country]', 'US');
            
            // Upload fake student ID
            const idPath = await page.$('input[type=file]');
            if (idPath) {
                await idPath.uploadFile('./fake-id.png');
            }
            
            // Submit form
            await page.click('button[type=submit]');
            
            // Wait for success
            await page.waitForSelector('text=Check your inbox', { timeout: 60000 });
            
            // Check email for license key
            const msgs = await this.mail.waitForMessage();
            const keyMatch = /Your license key is:\\s*([A-Z0-9]{24})/i.exec(msgs[0].text);
            
            if (keyMatch) {
                const key = keyMatch[1];
                await this.saveLicense(email, key, 'student');
                this.successCount++;
                console.log(\`✅ Harvested: \${key}\`);
                return key;
            } else {
                throw new Error('No license key found in email');
            }
            
        } catch (error) {
            this.failureCount++;
            console.error(\`❌ Harvest failed: \${error.message}\`);
            return null;
        }
    }

    async saveLicense(email, key, type) {
        return new Promise((resolve, reject) => {
            db.run(
                'INSERT OR REPLACE INTO licenses (email, key, type) VALUES (?, ?, ?)',
                [email, key, type],
                function(err) {
                    if (err) reject(err);
                    else resolve(this.lastID);
                }
            );
        });
    }

    async batchHarvest(count = 5) {
        console.log(\`🎯 Starting batch harvest of \${count} licenses...\`);
        
        for (let i = 0; i < count; i++) {
            console.log(\`📊 Progress: \${i + 1}/\${count}\`);
            await this.harvestStudentLicense();
            await new Promise(resolve => setTimeout(resolve, 2000)); // Rate limiting
        }
        
        console.log(\`✅ Batch harvest complete! Success: \${this.successCount}, Failed: \${this.failureCount}\`);
    }

    async close() {
        if (this.browser) {
            await this.browser.close();
        }
        db.close();
    }
}

// ULTRA execution
(async () => {
    const harvester = new UltraHarvester();
    await harvester.initialize();
    
    // Single harvest
    await harvester.harvestStudentLicense();
    
    // Or batch harvest
    // await harvester.batchHarvest(10);
    
    await harvester.close();
})();'''
            (harvester_dir / "harvest.js").write_text(harvest_js)
            
            # Create a more realistic fake student ID
            fake_id_data = base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAAdgAAAHYBTnsmCAAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAAANSURBVGhLY2AYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFo2AUjIJRMA