#!/usr/bin/env python3
"""
Business Logic Patterns - The SaaS Truth
"""

# Netflix Pattern
def get_recommendations(user_id):
    if is_subscribed(user_id):
        return fetch_personalized_recommendations(user_id)
    else:
        return {"error": "Subscription required"}

# Stripe Pattern  
def process_payment(amount, api_key):
    if api_key:
        return stripe.charge(amount, api_key)
    else:
        return {"error": "Invalid API key"}

# Shopify Pattern
def get_sales_data(merchant_id):
    if is_merchant(merchant_id):
        return fetch_sales_analytics(merchant_id)
    else:
        return {"error": "Merchant access required"}

# Your AWS Tool Pattern
def analyze_aws_costs(file, email):
    if is_paid_user(email):
        return full_cost_analysis(file)
    else:
        return {"error": "Payment required", "preview": basic_analysis(file)}

# The Universal SaaS Pattern:
# if (user_has_access):
#     return full_feature()
# else:
#     return limited_preview()
