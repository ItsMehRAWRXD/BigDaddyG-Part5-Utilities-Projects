from pydantic_settings import BaseSettings
from typing import Dict, List

class StripeSettings(BaseSettings):
    STRIPE_SECRET_KEY: str = "sk_test_your_stripe_secret_key"
    STRIPE_PUBLISHABLE_KEY: str = "pk_test_your_stripe_publishable_key"
    STRIPE_WEBHOOK_SECRET: str = "whsec_your_webhook_secret"
    
    # Pricing plans
    PRICING_PLANS: Dict[str, Dict] = {
        "basic": {
            "name": "Basic Plan",
            "price_id": "price_basic_monthly",
            "price": 29.99,
            "features": [
                "Basic cost analysis",
                "Monthly reports",
                "Email support"
            ]
        },
        "pro": {
            "name": "Pro Plan", 
            "price_id": "price_pro_monthly",
            "price": 99.99,
            "features": [
                "Advanced analytics",
                "Real-time monitoring",
                "Custom reports",
                "API access",
                "Priority support"
            ]
        },
        "enterprise": {
            "name": "Enterprise Plan",
            "price_id": "price_enterprise_monthly", 
            "price": 299.99,
            "features": [
                "Multi-account management",
                "Advanced forecasting",
                "Custom integrations",
                "Dedicated support",
                "SLA guarantee"
            ]
        }
    }
    
    class Config:
        env_file = ".env"

stripe_settings = StripeSettings()