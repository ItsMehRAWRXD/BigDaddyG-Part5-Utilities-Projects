#!/usr/bin/env python3
"""
Configuration checker for AWS Cost Analyzer SaaS
"""

import os
from dotenv import load_dotenv

def check_config():
    """Check if all required configuration is set"""
    load_dotenv()
    
    print("🔍 Checking configuration...")
    print()
    
    required_vars = {
        "STRIPE_SECRET_KEY": "Stripe Secret Key (get from https://dashboard.stripe.com/apikeys)",
        "STRIPE_PUBLISHABLE_KEY": "Stripe Publishable Key (get from https://dashboard.stripe.com/apikeys)",
        "SECRET_KEY": "Application Secret Key (auto-generated)"
    }
    
    optional_vars = {
        "AUTH0_DOMAIN": "Auth0 Domain (optional - get from https://manage.auth0.com/dashboard)",
        "AUTH0_CLIENT_ID": "Auth0 Client ID (optional)",
        "AUTH0_CLIENT_SECRET": "Auth0 Client Secret (optional)",
        "AUTH0_AUDIENCE": "Auth0 Audience (optional)"
    }
    
    all_good = True
    
    print("📋 Required Configuration:")
    for var, description in required_vars.items():
        value = os.getenv(var)
        if value and not value.startswith("your_") and not value.startswith("sk_test_your_") and not value.startswith("pk_test_your_"):
            print(f"✅ {var}: Set")
        else:
            print(f"❌ {var}: Not set - {description}")
            all_good = False
    
    print()
    print("📋 Optional Configuration:")
    for var, description in optional_vars.items():
        value = os.getenv(var)
        if value and not value.startswith("your_"):
            print(f"✅ {var}: Set")
        else:
            print(f"⚠️  {var}: Not set - {description}")
    
    print()
    if all_good:
        print("🎉 Configuration looks good! You can start the application.")
        print()
        print("🚀 To start the application:")
        print("   - Windows: Double-click start.bat")
        print("   - Mac/Linux: Run ./start.sh")
        print("   - Manual: python -m uvicorn backend.main:app --reload")
    else:
        print("❌ Please update your .env file with the required configuration.")
        print()
        print("📝 Edit .env file and add your actual API keys:")
        print("   - Stripe: https://dashboard.stripe.com/apikeys")
        print("   - Auth0: https://manage.auth0.com/dashboard (optional)")
    
    return all_good

if __name__ == "__main__":
    check_config()
