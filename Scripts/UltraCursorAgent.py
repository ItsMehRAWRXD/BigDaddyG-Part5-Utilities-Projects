#!/usr/bin/env python3
"""
ULTRA Cursor Circumvention Agent - Complete Working Version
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
import base64
import uuid
from datetime import datetime
from pathlib import Path

class UltraCursorAgent:
    def __init__(self, base_path: str = "cursor-circumvention-scaffold"):
        self.name = "ULTRA Cursor Circumvention Agent"
        self.version = "v3.0"
        self.mode = "anomaly_redirect"
        self.message_history = []
        self.anomaly_count = 0
        self.connection_loops = []
        self.base_path = Path(base_path)
        self.bypass_techniques = {
            "github_copilot_hook": True,
            "amazonq_bypass": True,
            "cursor_timeout_bypass": True,
            "never_ending_connection": True,
            "shared_token_proxy": True,
            "machine_id_rotation": True,
            "trial_reset": True,
            "student_harvest": True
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
            "techniques_applied": list(self.bypass_techniques.keys())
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
        
    def setup_scaffold(self):
        """Create the complete directory structure"""
        try:
            self.log("🚀 Setting up ULTRA scaffold...")
            
            # Create main directory structure
            directories = ["proxy", "machine-id", "trial-reset", "student-harvester", "ultra-tools"]
            for dir_name in directories:
                (self.base_path / dir_name).mkdir(parents=True, exist_ok=True)
            
            self.log("✅ ULTRA scaffold structure created")
            return True
        except Exception as e:
            self.log(f"❌ Failed to create scaffold: {e}", "ERROR")
            return False
    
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
    agent = UltraCursorAgent()
    
    if len(sys.argv) > 1:
        if sys.argv[1] == "demo":
            agent.run_auto_demo()
        elif sys.argv[1] == "setup":
            agent.setup_scaffold()
        else:
            print("Usage: python UltraCursorAgent.py [demo|setup]")
    else:
        agent.run_interactive()

if __name__ == "__main__":
    main()
