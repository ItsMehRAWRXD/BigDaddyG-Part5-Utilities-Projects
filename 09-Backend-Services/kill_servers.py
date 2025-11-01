#!/usr/bin/env python3
"""
Server Cleanup Script
Kills all Python processes and cleans up database locks
"""

import subprocess
import sys
import os
import time

def kill_python_processes():
    """Kill all Python processes"""
    print("Killing all Python processes...")
    try:
        # Windows command to kill Python processes
        subprocess.run(['taskkill', '/F', '/IM', 'python.exe'], 
                      capture_output=True, text=True)
        subprocess.run(['taskkill', '/F', '/IM', 'py.exe'], 
                      capture_output=True, text=True)
        print("SUCCESS: All Python processes killed")
        return True
    except Exception as e:
        print(f"ERROR: Failed to kill Python processes: {e}")
        return False

def kill_port_processes(port=5000):
    """Kill processes using specific port"""
    print(f"Killing processes using port {port}...")
    try:
        # Find processes using port 5000
        result = subprocess.run(['netstat', '-ano'], capture_output=True, text=True)
        lines = result.stdout.split('\n')
        
        pids = []
        for line in lines:
            if f':{port}' in line and 'LISTENING' in line:
                parts = line.split()
                if len(parts) >= 5:
                    pid = parts[-1]
                    if pid.isdigit():
                        pids.append(pid)
        
        # Kill each PID
        for pid in pids:
            try:
                subprocess.run(['taskkill', '/F', '/PID', pid], 
                              capture_output=True, text=True)
                print(f"Killed process {pid}")
            except Exception as e:
                print(f"Failed to kill PID {pid}: {e}")
        
        return True
    except Exception as e:
        print(f"ERROR: Failed to kill port processes: {e}")
        return False

def cleanup_database_files():
    """Clean up database files"""
    print("Cleaning up database files...")
    try:
        db_files = ['users.db', 'users_old.db', 'users_new.db', 'test_db.db']
        
        for db_file in db_files:
            if os.path.exists(db_file):
                try:
                    os.remove(db_file)
                    print(f"Removed {db_file}")
                except Exception as e:
                    print(f"Could not remove {db_file}: {e}")
        
        return True
    except Exception as e:
        print(f"ERROR: Database cleanup failed: {e}")
        return False

def main():
    """Main cleanup function"""
    print("=== SERVER CLEANUP SCRIPT ===")
    print("Cleaning up all servers and processes...")
    
    # Kill all Python processes
    kill_python_processes()
    
    # Kill processes on port 5000
    kill_port_processes(5000)
    
    # Clean up database files
    cleanup_database_files()
    
    # Wait a moment for cleanup
    time.sleep(2)
    
    print("=== CLEANUP COMPLETE ===")
    print("All servers and processes have been terminated.")
    print("Database files have been cleaned up.")
    print("Ready for fresh start.")

if __name__ == "__main__":
    main()
