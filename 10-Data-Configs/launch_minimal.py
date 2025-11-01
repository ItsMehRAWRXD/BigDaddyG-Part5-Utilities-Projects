#!/usr/bin/env python3
"""
AWS Cost Analyzer - Minimal MVP Launcher
50-line version that just works
"""

import subprocess
import sys
import os

def main():
    print("🚀 AWS Cost Analyzer - Minimal MVP")
    print("=" * 40)
    
    # Check if requirements are installed
    try:
        import fastapi
        import uvicorn
        import pandas
        print("✅ All dependencies found")
    except ImportError as e:
        print(f"❌ Missing dependency: {e}")
        print("Installing requirements...")
        subprocess.run([sys.executable, "-m", "pip", "install", "-r", "requirements_minimal.txt"])
    
    print("🌐 Starting server...")
    print("📊 Open: http://localhost:8000")
    print("🛑 Press Ctrl+C to stop")
    print("=" * 40)
    
    # Launch the app
    subprocess.run([
        sys.executable, "-m", "uvicorn", 
        "test_minimal:app", 
        "--reload", 
        "--host", "0.0.0.0", 
        "--port", "8000"
    ])

if __name__ == "__main__":
    main()
