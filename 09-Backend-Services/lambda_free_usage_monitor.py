#!/usr/bin/env python3
"""
Lambda Free Usage Monitor - Stay Within Free Tier
"""

import boto3
import json
from datetime import datetime, timedelta

class LambdaFreeUsageMonitor:
    def __init__(self):
        self.cloudwatch = boto3.client('cloudwatch')
        self.lambda_client = boto3.client('lambda')
        
        self.free_limits = {
            'requests': 1_000_000,
            'gb_seconds': 400_000
        }
    
    def get_current_usage(self):
        """Get current month Lambda usage"""
        
        # Get start of current month
        now = datetime.utcnow()
        start_of_month = datetime(now.year, now.month, 1)
        
        try:
            # Get invocation count
            invocations = self.cloudwatch.get_metric_statistics(
                Namespace='AWS/Lambda',
                MetricName='Invocations',
                StartTime=start_of_month,
                EndTime=now,
                Period=86400,
                Statistics=['Sum']
            )
            
            total_invocations = sum(point['Sum'] for point in invocations['Datapoints'])
            
            # Get duration metrics
            duration = self.cloudwatch.get_metric_statistics(
                Namespace='AWS/Lambda',
                MetricName='Duration',
                StartTime=start_of_month,
                EndTime=now,
                Period=86400,
                Statistics=['Sum']
            )
            
            total_duration_ms = sum(point['Sum'] for point in duration['Datapoints'])
            
            return {
                'requests_used': int(total_invocations),
                'duration_ms': total_duration_ms,
                'gb_seconds_used': self.calculate_gb_seconds(total_duration_ms),
                'period': f"{start_of_month.date()} to {now.date()}"
            }
            
        except Exception as e:
            print(f"Could not fetch usage: {e}")
            return {
                'requests_used': 0,
                'duration_ms': 0,
                'gb_seconds_used': 0,
                'period': 'unknown'
            }
    
    def calculate_gb_seconds(self, duration_ms, memory_mb=128):
        """Calculate GB-seconds from duration and memory"""
        duration_seconds = duration_ms / 1000
        memory_gb = memory_mb / 1024
        return duration_seconds * memory_gb
    
    def check_free_tier_status(self):
        """Check if still within free tier"""
        
        usage = self.get_current_usage()
        
        requests_remaining = self.free_limits['requests'] - usage['requests_used']
        gb_seconds_remaining = self.free_limits['gb_seconds'] - usage['gb_seconds_used']
        
        status = {
            'within_free_tier': (
                usage['requests_used'] < self.free_limits['requests'] and
                usage['gb_seconds_used'] < self.free_limits['gb_seconds']
            ),
            'usage': usage,
            'remaining': {
                'requests': max(0, requests_remaining),
                'gb_seconds': max(0, gb_seconds_remaining)
            },
            'usage_percentage': {
                'requests': (usage['requests_used'] / self.free_limits['requests']) * 100,
                'gb_seconds': (usage['gb_seconds_used'] / self.free_limits['gb_seconds']) * 100
            }
        }
        
        return status
    
    def get_safe_usage_recommendations(self):
        """Get recommendations to stay within free tier"""
        
        status = self.check_free_tier_status()
        
        recommendations = []
        
        if status['usage_percentage']['requests'] > 80:
            recommendations.append("⚠️ Request usage > 80% - Consider request batching")
        
        if status['usage_percentage']['gb_seconds'] > 80:
            recommendations.append("⚠️ Compute usage > 80% - Optimize execution time")
        
        if status['within_free_tier']:
            recommendations.append("✅ Currently within free tier limits")
        else:
            recommendations.append("❌ Exceeded free tier - charges will apply")
        
        # Calculate safe daily usage
        now = datetime.utcnow()
        days_in_month = (datetime(now.year, now.month + 1, 1) - datetime(now.year, now.month, 1)).days
        days_remaining = days_in_month - now.day
        
        if days_remaining > 0:
            safe_daily_requests = status['remaining']['requests'] / days_remaining
            safe_daily_gb_seconds = status['remaining']['gb_seconds'] / days_remaining
            
            recommendations.append(f"📊 Safe daily usage: {safe_daily_requests:.0f} requests, {safe_daily_gb_seconds:.0f} GB-seconds")
        
        return {
            'status': status,
            'recommendations': recommendations
        }

def monitor_free_usage():
    """Monitor Lambda free tier usage"""
    
    monitor = LambdaFreeUsageMonitor()
    report = monitor.get_safe_usage_recommendations()
    
    print("🆓 Lambda Free Tier Usage Report")
    print("=" * 40)
    
    status = report['status']
    usage = status['usage']
    
    print(f"Period: {usage['period']}")
    print(f"Requests Used: {usage['requests_used']:,} / 1,000,000 ({status['usage_percentage']['requests']:.1f}%)")
    print(f"GB-Seconds Used: {usage['gb_seconds_used']:.0f} / 400,000 ({status['usage_percentage']['gb_seconds']:.1f}%)")
    print(f"Free Tier Status: {'✅ SAFE' if status['within_free_tier'] else '❌ EXCEEDED'}")
    print()
    
    print("Remaining This Month:")
    print(f"  Requests: {status['remaining']['requests']:,.0f}")
    print(f"  GB-Seconds: {status['remaining']['gb_seconds']:.0f}")
    print()
    
    print("Recommendations:")
    for rec in report['recommendations']:
        print(f"  {rec}")
    
    return report

if __name__ == "__main__":
    monitor_free_usage()