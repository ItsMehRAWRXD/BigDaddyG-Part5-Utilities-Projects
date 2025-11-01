#!/usr/bin/env python3
"""
Lambda Free Tier Strategies - Stay Within Free Limits
"""

class LambdaFreeTierStrategies:
    def __init__(self):
        self.free_limits = {
            'requests_per_month': 1_000_000,
            'gb_seconds_per_month': 400_000,
            'min_memory_mb': 128,
            'max_duration_seconds': 900
        }
    
    def calculate_free_usage_limits(self):
        """Calculate exact free tier limits"""
        
        # With minimum 128MB memory
        memory_gb = 0.128
        max_execution_seconds = self.free_limits['gb_seconds_per_month'] / memory_gb
        
        return {
            'max_requests': self.free_limits['requests_per_month'],
            'max_execution_seconds': max_execution_seconds,  # 3,125,000 seconds
            'max_execution_hours': max_execution_seconds / 3600,  # 868 hours
            'max_execution_days': max_execution_seconds / 86400,  # 36 days
            'memory_mb': 128
        }
    
    def strategy_1_maximize_requests(self):
        """Strategy 1: Maximize request count"""
        
        code = '''
import json

def lambda_handler(event, context):
    # Ultra-fast processing to maximize requests
    return {
        'statusCode': 200,
        'body': json.dumps({
            'processed': True,
            'timestamp': context.aws_request_id
        })
    }
        '''
        
        return {
            'strategy': 'Maximize Requests',
            'description': 'Process 1M requests with minimal execution time',
            'code': code,
            'memory': 128,
            'timeout': 3,
            'estimated_requests': 1_000_000,
            'estimated_cost': 0.00
        }
    
    def strategy_2_maximize_compute(self):
        """Strategy 2: Maximize compute time"""
        
        code = '''
import json
import time
import math

def lambda_handler(event, context):
    # Use maximum free compute time
    target_duration = min(900, event.get('duration', 300))  # Max 15 minutes
    
    start_time = time.time()
    results = []
    
    while (time.time() - start_time) < target_duration - 1:
        # Useful computation
        for i in range(10000):
            results.append(math.sqrt(i))
        
        # Check remaining time
        if context.get_remaining_time_in_millis() < 2000:
            break
    
    return {
        'statusCode': 200,
        'body': json.dumps({
            'processed_items': len(results),
            'duration': time.time() - start_time
        })
    }
        '''
        
        return {
            'strategy': 'Maximize Compute',
            'description': 'Use 400K GB-seconds with 128MB memory',
            'code': code,
            'memory': 128,
            'timeout': 900,
            'estimated_execution_hours': 868,
            'estimated_cost': 0.00
        }
    
    def strategy_3_scheduled_processing(self):
        """Strategy 3: Scheduled processing to spread usage"""
        
        code = '''
import json
import boto3
from datetime import datetime

def lambda_handler(event, context):
    # Process data in scheduled chunks
    
    # Check if we're within free tier limits
    current_month = datetime.now().month
    
    # Simulate processing based on schedule
    if event.get('source') == 'aws.events':  # CloudWatch Events
        # Scheduled execution
        result = process_scheduled_task()
    else:
        # On-demand execution
        result = process_on_demand_task(event)
    
    return {
        'statusCode': 200,
        'body': json.dumps(result)
    }

def process_scheduled_task():
    # Process background tasks
    return {'type': 'scheduled', 'processed': True}

def process_on_demand_task(event):
    # Process user requests
    return {'type': 'on_demand', 'data': event.get('data')}
        '''
        
        return {
            'strategy': 'Scheduled Processing',
            'description': 'Spread usage across month with CloudWatch Events',
            'code': code,
            'memory': 128,
            'timeout': 60,
            'schedule': 'rate(1 hour)',  # Run every hour
            'estimated_cost': 0.00
        }
    
    def strategy_4_event_driven(self):
        """Strategy 4: Event-driven processing"""
        
        code = '''
import json
import boto3

def lambda_handler(event, context):
    # Process events from various AWS services
    
    event_source = event.get('Records', [{}])[0].get('eventSource', 'unknown')
    
    if event_source == 'aws:s3':
        return process_s3_event(event)
    elif event_source == 'aws:dynamodb':
        return process_dynamodb_event(event)
    elif event_source == 'aws:sqs':
        return process_sqs_event(event)
    else:
        return process_generic_event(event)

def process_s3_event(event):
    # Process S3 object uploads/changes
    bucket = event['Records'][0]['s3']['bucket']['name']
    key = event['Records'][0]['s3']['object']['key']
    
    return {
        'statusCode': 200,
        'body': json.dumps({
            'processed': f's3://{bucket}/{key}',
            'type': 's3_event'
        })
    }

def process_dynamodb_event(event):
    # Process DynamoDB stream events
    return {'statusCode': 200, 'body': json.dumps({'type': 'dynamodb_event'})}

def process_sqs_event(event):
    # Process SQS messages
    return {'statusCode': 200, 'body': json.dumps({'type': 'sqs_event'})}

def process_generic_event(event):
    # Process other events
    return {'statusCode': 200, 'body': json.dumps({'type': 'generic_event'})}
        '''
        
        return {
            'strategy': 'Event-Driven',
            'description': 'React to AWS service events (S3, DynamoDB, SQS)',
            'code': code,
            'memory': 128,
            'timeout': 30,
            'triggers': ['S3', 'DynamoDB', 'SQS', 'API Gateway'],
            'estimated_cost': 0.00
        }
    
    def strategy_5_api_backend(self):
        """Strategy 5: API Gateway backend"""
        
        code = '''
import json

def lambda_handler(event, context):
    # Handle API Gateway requests
    
    http_method = event.get('httpMethod', 'GET')
    path = event.get('path', '/')
    
    if http_method == 'GET':
        return handle_get_request(event)
    elif http_method == 'POST':
        return handle_post_request(event)
    else:
        return {
            'statusCode': 405,
            'headers': {'Content-Type': 'application/json'},
            'body': json.dumps({'error': 'Method not allowed'})
        }

def handle_get_request(event):
    return {
        'statusCode': 200,
        'headers': {'Content-Type': 'application/json'},
        'body': json.dumps({
            'message': 'GET request processed',
            'path': event.get('path'),
            'queryStringParameters': event.get('queryStringParameters')
        })
    }

def handle_post_request(event):
    body = json.loads(event.get('body', '{}'))
    
    return {
        'statusCode': 200,
        'headers': {'Content-Type': 'application/json'},
        'body': json.dumps({
            'message': 'POST request processed',
            'received_data': body
        })
    }
        '''
        
        return {
            'strategy': 'API Backend',
            'description': 'Handle API Gateway requests within free tier',
            'code': code,
            'memory': 128,
            'timeout': 30,
            'integration': 'API Gateway',
            'estimated_requests': 1_000_000,
            'estimated_cost': 0.00
        }
    
    def get_all_strategies(self):
        """Get all free tier strategies"""
        
        return {
            'free_limits': self.calculate_free_usage_limits(),
            'strategies': {
                'maximize_requests': self.strategy_1_maximize_requests(),
                'maximize_compute': self.strategy_2_maximize_compute(),
                'scheduled_processing': self.strategy_3_scheduled_processing(),
                'event_driven': self.strategy_4_event_driven(),
                'api_backend': self.strategy_5_api_backend()
            }
        }
    
    def create_deployment_scripts(self):
        """Create deployment scripts for all strategies"""
        
        strategies = self.get_all_strategies()
        
        for name, strategy in strategies['strategies'].items():
            # Save Lambda code
            with open(f'{name}_lambda.py', 'w') as f:
                f.write(strategy['code'])
            
            # Create deployment script
            deploy_script = f'''#!/bin/bash
# Deploy {strategy['strategy']} Lambda

# Create deployment package
zip {name}_lambda.zip {name}_lambda.py

# Deploy to AWS
aws lambda create-function \\
    --function-name {name.replace('_', '-')} \\
    --runtime python3.9 \\
    --role arn:aws:iam::YOUR_ACCOUNT:role/lambda-execution-role \\
    --handler {name}_lambda.lambda_handler \\
    --zip-file fileb://{name}_lambda.zip \\
    --memory-size {strategy['memory']} \\
    --timeout {strategy['timeout']} \\
    --description "{strategy['description']}"

echo "✅ Deployed {strategy['strategy']} Lambda function"
            '''
            
            with open(f'deploy_{name}.sh', 'w') as f:
                f.write(deploy_script)
        
        print("✅ Created deployment scripts for all strategies")

def maximize_free_tier():
    """Maximize Lambda free tier usage"""
    
    strategies = LambdaFreeTierStrategies()
    all_strategies = strategies.get_all_strategies()
    
    print("🆓 Lambda Free Tier Maximization Strategies")
    print("=" * 50)
    
    limits = all_strategies['free_limits']
    print(f"Free Tier Limits:")
    print(f"  Max Requests: {limits['max_requests']:,}")
    print(f"  Max Execution: {limits['max_execution_hours']:.0f} hours")
    print(f"  Memory: {limits['memory_mb']} MB")
    print()
    
    for name, strategy in all_strategies['strategies'].items():
        print(f"Strategy: {strategy['strategy']}")
        print(f"  Description: {strategy['description']}")
        print(f"  Memory: {strategy['memory']} MB")
        print(f"  Timeout: {strategy['timeout']} seconds")
        print(f"  Cost: ${strategy['estimated_cost']:.2f}")
        print()
    
    # Create deployment files
    strategies.create_deployment_scripts()
    
    return all_strategies

if __name__ == "__main__":
    result = maximize_free_tier()
    print("✅ Free tier maximization strategies ready!")
    print("📁 Deployment scripts created for all strategies")