# Migration Guide: From Simulations to Real AWS

## Overview

This guide walks through replacing all placeholder/simulation code with real AWS SDK implementations.

## Prerequisites

### 1. Install Dependencies

```bash
npm install @aws-sdk/client-ec2 \
            @aws-sdk/client-s3 \
            @aws-sdk/client-lambda \
            @aws-sdk/client-dynamodb \
            @aws-sdk/client-cloudwatch \
            @aws-sdk/client-bedrock-runtime \
            @aws-sdk/client-iam \
            @aws-sdk/client-cloudformation \
            @aws-sdk/client-cost-explorer \
            @aws-sdk/client-securityhub \
            @aws-sdk/client-sts
```

### 2. AWS Account Setup

1. Create IAM user with programmatic access
2. Attach required policies:
   - `AmazonEC2ReadOnlyAccess`
   - `AmazonS3ReadOnlyAccess`
   - `AWSLambda_ReadOnlyAccess`
   - `CloudWatchReadOnlyAccess`
   - `AmazonBedrockFullAccess`
   - `AWSSupportAccess` (for Cost Explorer)

3. Generate access keys
4. Store securely (use AWS Secrets Manager or environment variables)

## Step-by-Step Migration

### Step 1: Replace aws-integration.js

**Current (Simulation):**
```javascript
simulateAWSResponse(prompt) {
    if (prompt.includes('EC2')) {
        return {
            success: true,
            data: [{ InstanceId: 'i-fake123' }]
        };
    }
}
```

**New (Real AWS):**
```javascript
async getEC2Instances() {
    const { DescribeInstancesCommand } = require('@aws-sdk/client-ec2');
    const command = new DescribeInstancesCommand({});
    const response = await this.ec2Client.send(command);
    return response.Reservations.flatMap(r => r.Instances);
}
```

**Migration Steps:**
1. Import `RealAWSImplementation` from `aws-real-implementation.js`
2. Replace `simulateAWSResponse()` calls with real methods
3. Remove all `simulate*()` functions
4. Update error handling

### Step 2: Update Credential Management

**Current (Insecure):**
```javascript
const accessKeyId = localStorage.getItem('aws_access_key_id');
```

**New (Secure):**
```javascript
// Option 1: Environment Variables
const credentials = {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
};

// Option 2: AWS Cognito
const { CognitoIdentityClient } = require('@aws-sdk/client-cognito-identity');
const credentials = await getCognitoCredentials();

// Option 3: IAM Roles (for EC2/Lambda)
// Credentials automatically provided by AWS SDK
```

### Step 3: Replace Bedrock Simulation

**Current (Simulation):**
```javascript
simulateAWSChat(message, context) {
    return {
        response: `Generic response about: ${message}`
    };
}
```

**New (Real Bedrock):**
```javascript
async chat(message, context = {}) {
    const { InvokeModelCommand } = require('@aws-sdk/client-bedrock-runtime');
    
    const payload = {
        anthropic_version: 'bedrock-2023-05-31',
        max_tokens: 4096,
        system: context.systemPrompt || 'You are an AWS expert.',
        messages: [{ role: 'user', content: message }]
    };
    
    const command = new InvokeModelCommand({
        modelId: 'anthropic.claude-3-sonnet-20240229-v1:0',
        body: JSON.stringify(payload)
    });
    
    const response = await this.bedrockClient.send(command);
    return JSON.parse(new TextDecoder().decode(response.body));
}
```

### Step 4: Add Error Handling

**Implement Retry Logic:**
```javascript
async executeWithRetry(operation, maxRetries = 3) {
    for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
            return await operation();
        } catch (error) {
            if (error.name === 'AccessDeniedException') {
                throw error; // Don't retry auth errors
            }
            
            if (attempt < maxRetries - 1) {
                const delay = Math.pow(2, attempt) * 1000;
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
    }
}
```

### Step 5: Implement Caching

**Add Caching Layer:**
```javascript
class CacheManager {
    constructor(ttl = 300000) { // 5 minutes default
        this.cache = new Map();
        this.ttl = ttl;
    }
    
    get(key) {
        const cached = this.cache.get(key);
        if (cached && Date.now() - cached.timestamp < this.ttl) {
            return cached.data;
        }
        return null;
    }
    
    set(key, data) {
        this.cache.set(key, {
            data: data,
            timestamp: Date.now()
        });
    }
    
    clear() {
        this.cache.clear();
    }
}
```

### Step 6: Update HTML Integration

**Current:**
```html
<script src="aws-integration.js"></script>
```

**New:**
```html
<script type="module">
    import { RealAWSImplementation } from './aws-real-implementation.js';
    
    const aws = new RealAWSImplementation();
    await aws.configure({
        accessKeyId: 'YOUR_KEY',
        secretAccessKey: 'YOUR_SECRET',
        region: 'us-east-1'
    });
    
    // Use real AWS
    const instances = await aws.getEC2Instances();
    console.log(instances);
</script>
```

## Testing the Migration

### 1. Unit Tests

```javascript
// test/aws-integration.test.js
const RealAWSImplementation = require('../aws-real-implementation');

describe('AWS Integration', () => {
    let aws;
    
    beforeEach(() => {
        aws = new RealAWSImplementation();
    });
    
    test('should list EC2 instances', async () => {
        await aws.configure({
            accessKeyId: process.env.AWS_ACCESS_KEY_ID,
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
            region: 'us-east-1'
        });
        
        const instances = await aws.getEC2Instances();
        expect(Array.isArray(instances)).toBe(true);
    });
    
    test('should handle errors gracefully', async () => {
        await aws.configure({
            accessKeyId: 'invalid',
            secretAccessKey: 'invalid',
            region: 'us-east-1'
        });
        
        await expect(aws.getEC2Instances()).rejects.toThrow();
    });
});
```

### 2. Integration Tests

```javascript
// test/integration.test.js
describe('AWS Integration Tests', () => {
    test('should retrieve and cache EC2 instances', async () => {
        const aws = new RealAWSImplementation();
        await aws.configure(credentials);
        
        const start1 = Date.now();
        const instances1 = await aws.getEC2Instances();
        const time1 = Date.now() - start1;
        
        const start2 = Date.now();
        const instances2 = await aws.getEC2Instances();
        const time2 = Date.now() - start2;
        
        expect(instances1).toEqual(instances2);
        expect(time2).toBeLessThan(time1); // Cached should be faster
    });
});
```

## Verification Checklist

### Before Migration
- [ ] Backup all files
- [ ] Document current functionality
- [ ] Create test AWS account
- [ ] Set up monitoring

### During Migration
- [ ] Install all dependencies
- [ ] Configure credentials securely
- [ ] Replace simulation functions one by one
- [ ] Test each replacement
- [ ] Update error handling
- [ ] Add caching
- [ ] Update documentation

### After Migration
- [ ] Run all tests
- [ ] Verify no simulation code remains
- [ ] Check error handling works
- [ ] Verify caching works
- [ ] Monitor AWS costs
- [ ] Update user documentation

## Common Issues & Solutions

### Issue 1: "AccessDeniedException"
**Solution:** Check IAM permissions, ensure user has required policies

### Issue 2: "Rate Exceeded"
**Solution:** Implement exponential backoff and caching

### Issue 3: "Invalid Credentials"
**Solution:** Verify credentials are correct and not expired

### Issue 4: "Region Not Found"
**Solution:** Ensure region is valid (e.g., 'us-east-1')

### Issue 5: High Costs
**Solution:** Implement caching, reduce API calls, use pagination

## Performance Optimization

### 1. Batch Requests
```javascript
// Instead of multiple calls
const instances = await Promise.all([
    aws.getEC2Instances(),
    aws.getS3Buckets(),
    aws.getLambdaFunctions()
]);
```

### 2. Pagination
```javascript
async getAllInstances() {
    let instances = [];
    let nextToken = null;
    
    do {
        const result = await this.ec2Client.send(
            new DescribeInstancesCommand({ NextToken: nextToken })
        );
        instances.push(...result.Reservations.flatMap(r => r.Instances));
        nextToken = result.NextToken;
    } while (nextToken);
    
    return instances;
}
```

### 3. Parallel Processing
```javascript
const results = await Promise.allSettled([
    aws.getEC2Instances(),
    aws.getS3Buckets(),
    aws.getLambdaFunctions()
]);
```

## Security Best Practices

1. **Never hardcode credentials**
2. **Use IAM roles when possible**
3. **Implement least privilege**
4. **Rotate credentials regularly**
5. **Enable MFA**
6. **Use AWS Secrets Manager**
7. **Encrypt data in transit**
8. **Log all API calls**
9. **Monitor for anomalies**
10. **Regular security audits**

## Cost Management

### Monitor Usage
```javascript
async monitorCosts() {
    const costs = await aws.getCostAnalysis(30);
    
    if (costs.totalCost > THRESHOLD) {
        console.warn('Cost threshold exceeded!');
        // Send alert
    }
}
```

### Set Budgets
- Use AWS Budgets to set spending limits
- Configure alerts for cost thresholds
- Review Cost Explorer regularly

## Rollback Plan

If migration fails:

1. **Revert to simulation code**
   ```bash
   git checkout HEAD~1 aws-integration.js
   ```

2. **Restore from backup**
   ```bash
   cp backup/aws-integration.js.bak aws-integration.js
   ```

3. **Use feature flag**
   ```javascript
   const USE_REAL_AWS = process.env.USE_REAL_AWS === 'true';
   
   if (USE_REAL_AWS) {
       return await realAWS.getInstances();
   } else {
       return simulateInstances();
   }
   ```

## Next Steps

1. Complete migration for all services
2. Add comprehensive tests
3. Set up monitoring
4. Document API usage
5. Train team on new implementation
6. Monitor costs and performance
7. Optimize based on metrics

## Support

For issues or questions:
- Check AWS SDK documentation
- Review CloudWatch logs
- Check IAM permissions
- Verify credentials
- Test with AWS CLI first
