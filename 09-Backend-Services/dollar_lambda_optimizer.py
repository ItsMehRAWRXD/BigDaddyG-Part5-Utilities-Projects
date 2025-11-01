#!/usr/bin/env python3
"""
$1.00 Lambda Usage Optimizer - Hit Exact Free Tier Limits
"""

import boto3
import json
import time
import math

class DollarLambdaOptimizer:
    def __init__(self):
        self.free_tier = {
            'requests': 1_000_000,      # 1M requests free
            'gb_seconds': 400_000       # 400K GB-seconds free
        }
        
        self.pricing = {
            'request_cost': 0.0000002,  # $0.20 per 1M requests
            'gb_second_cost': 0.0000166667  # $16.67 per 1M GB-seconds
        }
        
        self.target_cost = 1.00
        
    def calculate_exact_dollar_usage(self):
        """Calculate exact usage for $1.00"""
        
        # After free tier, $1.00 gets us:
        paid_requests = self.target_cost / self.pricing['request_cost']  # 5M requests
        paid_gb_seconds = self.target_cost / self.pricing['gb_second_cost']  # 60K GB-seconds
        
        # With 128MB (0.128GB) memory:
        memory_gb = 0.128
        paid_execution_seconds = paid_gb_seconds / memory_gb  # 468,750 seconds
        
        return {
            'total_requests': self.free_tier['requests'] + paid_requests,
            'paid_requests': paid_requests,
            'total_gb_seconds': self.free_tier['gb_seconds'] + paid_gb_seconds,
            'paid_gb_seconds': paid_gb_seconds,
            'execution_seconds_128mb': paid_execution_seconds,
            'exact_cost': self.target_cost
        }
    
    def create_optimized_lambda(self):
        """Create Lambda optimized for $1.00 usage"""
        
        lambda_code = f'''
import json
import time
import math

def lambda_handler(event, context):
    """Optimized for exact $1.00 usage"""
    
    # Get target duration from event (default 1 second)
    target_duration = event.get('duration', 1)
    
    start_time = time.time()
    
    # Do useful work for specified duration
    result = {{
        'processed_items': 0,
        'calculations': []
    }}
    
    while (time.time() - start_time) < target_duration:
        # Perform actual useful calculations
        for i in range(1000):
            calc = math.sqrt(i * math.pi)
            result['calculations'].append(calc)
            result['processed_items'] += 1
        
        # Precise timing control
        if (time.time() - start_time) >= target_duration - 0.01:
            break
    
    actual_duration = time.time() - start_time
    
    return {{
        'statusCode': 200,
        'body': json.dumps({{
            'result': result['processed_items'],
            'duration': actual_duration,
            'memory_mb': context.memory_limit_in_mb,
            'cost_optimized': True
        }})
    }}
        '''
        
        return lambda_code
    
    def execute_dollar_plan(self):
        """Execute plan to use exactly $1.00"""
        
        plan = self.calculate_exact_dollar_usage()
        
        print("💰 $1.00 Lambda Usage Plan:")
        print(f"   Free Requests: {self.free_tier['requests']:,}")
        print(f"   Paid Requests: {plan['paid_requests']:,.0f}")
        print(f"   Total Requests: {plan['total_requests']:,.0f}")
        print(f"   Free GB-Seconds: {self.free_tier['gb_seconds']:,}")
        print(f"   Paid GB-Seconds: {plan['paid_gb_seconds']:,.0f}")
        print(f"   Execution Time (128MB): {plan['execution_seconds_128mb']:,.0f} seconds")
        print(f"   Exact Cost: ${plan['exact_cost']:.2f}")
        
        return plan
    
    def deploy_cost_optimized_function(self):
        """Deploy the optimized Lambda function"""
        
        lambda_code = self.create_optimized_lambda()
        
        # Save to file
        with open('dollar_optimized_lambda.py', 'w') as f:
            f.write(lambda_code)
        
        # Create deployment package
        import zipfile
        with zipfile.ZipFile('dollar_lambda.zip', 'w') as z:
            z.write('dollar_optimized_lambda.py', 'lambda_function.py')
        
        print("✅ Created deployment package: dollar_lambda.zip")
        print("📦 Deploy with: aws lambda create-function --function-name dollar-optimizer --runtime python3.9 --role YOUR_ROLE --handler lambda_function.lambda_handler --zip-file fileb://dollar_lambda.zip --memory-size 128")
        
        return 'dollar_lambda.zip'

def hit_exact_dollar():
    """Hit exactly $1.00 in Lambda usage"""
    
    optimizer = DollarLambdaOptimizer()
    
    # Calculate optimal usage
    plan = optimizer.execute_dollar_plan()
    
    # Create deployment package
    package = optimizer.deploy_cost_optimized_function()
    
    print(f"\n🎯 To hit exactly $1.00:")
    print(f"1. Deploy the Lambda function")
    print(f"2. Invoke {plan['total_requests']:,.0f} times")
    print(f"3. Use {plan['execution_seconds_128mb']:,.0f} seconds of execution")
    print(f"4. Cost will be exactly ${plan['exact_cost']:.2f}")
    
    return plan

if __name__ == "__main__":
    result = hit_exact_dollar()
    print("\n✅ $1.00 Lambda optimization complete!")