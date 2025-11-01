"""
Stripe configuration for AWS Cost Analyzer SaaS
"""

import os
from typing import Dict, Any

# Stripe Configuration
STRIPE_CONFIG = {
    "secret_key": os.getenv("STRIPE_SECRET_KEY", "sk_test_your_stripe_secret_key"),
    "publishable_key": os.getenv("STRIPE_PUBLISHABLE_KEY", "pk_test_your_stripe_publishable_key"),
    "webhook_secret": os.getenv("STRIPE_WEBHOOK_SECRET", "whsec_your_webhook_secret"),
    "currency": "usd",
    "mode": "test"  # Change to "live" for production
}

# Subscription Plans Configuration
SUBSCRIPTION_PLANS = {
    "starter": {
        "name": "Starter",
        "description": "Perfect for small teams getting started with AWS cost optimization",
        "price": 29,
        "price_id": "price_starter_monthly",  # Replace with actual Stripe price ID
        "interval": "month",
        "features": [
            "Up to 5 AWS accounts",
            "Basic cost analysis",
            "Monthly reports",
            "Email support",
            "CSV/JSON file upload",
            "Cost trend visualization"
        ],
        "limits": {
            "aws_accounts": 5,
            "reports_per_month": 10,
            "file_uploads_per_month": 50
        }
    },
    "professional": {
        "name": "Professional",
        "description": "Advanced features for growing businesses with complex AWS infrastructure",
        "price": 99,
        "price_id": "price_professional_monthly",  # Replace with actual Stripe price ID
        "interval": "month",
        "features": [
            "Unlimited AWS accounts",
            "Advanced cost analysis",
            "Real-time monitoring",
            "Custom reports",
            "Priority support",
            "API access",
            "Automated alerts",
            "Cost forecasting",
            "Optimization recommendations"
        ],
        "limits": {
            "aws_accounts": -1,  # Unlimited
            "reports_per_month": -1,  # Unlimited
            "file_uploads_per_month": -1  # Unlimited
        }
    },
    "enterprise": {
        "name": "Enterprise",
        "description": "Complete solution for large organizations with custom requirements",
        "price": 299,
        "price_id": "price_enterprise_monthly",  # Replace with actual Stripe price ID
        "interval": "month",
        "features": [
            "Everything in Professional",
            "Custom integrations",
            "Dedicated support",
            "SLA guarantee",
            "On-premise deployment",
            "White-label options",
            "Custom reporting",
            "Advanced analytics",
            "Multi-tenant support"
        ],
        "limits": {
            "aws_accounts": -1,  # Unlimited
            "reports_per_month": -1,  # Unlimited
            "file_uploads_per_month": -1,  # Unlimited
            "custom_integrations": -1  # Unlimited
        }
    }
}

# Stripe Webhook Events to Handle
WEBHOOK_EVENTS = [
    "customer.subscription.created",
    "customer.subscription.updated",
    "customer.subscription.deleted",
    "invoice.payment_succeeded",
    "invoice.payment_failed",
    "customer.created",
    "customer.updated",
    "payment_method.attached"
]

# Stripe Checkout Configuration
CHECKOUT_CONFIG = {
    "success_url": "https://your-domain.com/success?session_id={CHECKOUT_SESSION_ID}",
    "cancel_url": "https://your-domain.com/cancel",
    "payment_method_types": ["card"],
    "mode": "subscription",
    "billing_address_collection": "required",
    "customer_creation": "always"
}

# Stripe Customer Portal Configuration
CUSTOMER_PORTAL_CONFIG = {
    "return_url": "https://your-domain.com/dashboard",
    "features": {
        "payment_method_update": {"enabled": True},
        "subscription_cancel": {"enabled": True},
        "subscription_pause": {"enabled": False},
        "invoice_history": {"enabled": True}
    }
}

def get_plan_config(plan_id: str) -> Dict[str, Any]:
    """Get configuration for a specific plan"""
    return SUBSCRIPTION_PLANS.get(plan_id, {})

def get_all_plans() -> Dict[str, Any]:
    """Get all available plans"""
    return SUBSCRIPTION_PLANS

def is_valid_plan(plan_id: str) -> bool:
    """Check if a plan ID is valid"""
    return plan_id in SUBSCRIPTION_PLANS

def get_plan_price(plan_id: str) -> int:
    """Get the price for a specific plan"""
    plan = get_plan_config(plan_id)
    return plan.get("price", 0)

def get_plan_features(plan_id: str) -> list:
    """Get features for a specific plan"""
    plan = get_plan_config(plan_id)
    return plan.get("features", [])

def get_plan_limits(plan_id: str) -> Dict[str, int]:
    """Get limits for a specific plan"""
    plan = get_plan_config(plan_id)
    return plan.get("limits", {})
