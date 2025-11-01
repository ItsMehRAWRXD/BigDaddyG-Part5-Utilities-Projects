#!/usr/bin/env python3
"""
AWS Cost Analyzer SaaS - MINIMAL START
Just run this to test the core functionality
"""

import os
import sys
import subprocess
from pathlib import Path

def main():
    print("🚀 Starting AWS Cost Analyzer SaaS - MINIMAL VERSION")
    print("=" * 60)
    
    # Check if we're in the right directory
    if not Path("backend/minimal_main.py").exists():
        print("❌ Please run this from the aws-cost-saas directory")
        return False
    
    # Check if .env exists (optional for minimal version)
    if not Path(".env").exists():
        print("⚠️  No .env file found - running in demo mode")
        print("📝 To add Stripe/OpenAI later, create .env file")
    
    print("✅ Starting minimal server...")
    print()
    print("🌐 Your SaaS will be available at:")
    print("   http://localhost:8000")
    print()
    print("📊 Test with sample data:")
    print("   1. Go to http://localhost:8000")
    print("   2. Click 'Download sample CSV'")
    print("   3. Upload the sample file")
    print("   4. See your cost analysis!")
    print()
    print("Press Ctrl+C to stop")
    print("=" * 60)
    
    try:
        # Start the minimal FastAPI server
        subprocess.run([
            sys.executable, "-m", "uvicorn", 
            "backend.minimal_main:app", 
            "--reload", 
            "--host", "0.0.0.0", 
            "--port", "8000"
        ])
    except KeyboardInterrupt:
        print("\n👋 Server stopped. Goodbye!")
    except Exception as e:
        print(f"\n❌ Error: {e}")
        return False
    
    return True

if __name__ == "__main__":
    success = main()
    if not success:
        sys.exit(1)
