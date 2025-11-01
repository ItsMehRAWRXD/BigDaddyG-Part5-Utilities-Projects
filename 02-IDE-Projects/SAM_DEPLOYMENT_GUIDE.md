# 🚀 SAM Deployment Guide

## 🎯 Prerequisites

### 1. Install AWS CLI
```bash
# Windows
winget install Amazon.AWSCLI

# Or download from: https://aws.amazon.com/cli/
```

### 2. Install AWS SAM CLI
```bash
# Windows
winget install Amazon.SAM-CLI

# Or download from: https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html
```

### 3. Configure AWS Credentials
```bash
aws configure
# Enter your AWS Access Key ID
# Enter your AWS Secret Access Key
# Enter your default region (us-east-1)
# Enter your default output format (json)
```

## 🚀 Deploy with SAM

### 1. Build the Application
```bash
sam build
```

### 2. Deploy with Guided Setup
```bash
sam deploy --guided
```

### 3. Follow the Prompts
```
Stack Name: aws-cost-analyzer
AWS Region: us-east-1
Parameter Environment: production
#SAM configuration file: samconfig.toml
#SAM configuration environment: default
Confirm changes before deploy: Y
Allow SAM CLI IAM role creation: Y
Save parameters to configuration file: Y
```

### 4. Deploy
```bash
sam deploy
```

## 🌐 Test Your Deployment

### 1. Get API Gateway URL
```bash
aws cloudformation describe-stacks --stack-name aws-cost-analyzer --query 'Stacks[0].Outputs'
```

### 2. Test the API
```bash
curl https://your-api-gateway-url.amazonaws.com/prod/
```

### 3. Upload Test File
```bash
curl -X POST -F "file=@sample_data.csv" -F "email=test@example.com" https://your-api-gateway-url.amazonaws.com/prod/upload
```

## 📊 Expected Output

```json
{
  "status": "success",
  "data": {
    "total_cost": 166.76,
    "services": {
      "Amazon Elastic Compute Cloud": 45.67,
      "Amazon Simple Storage Service": 23.45,
      "Amazon Relational Database Service": 67.89,
      "AWS Lambda": 12.34,
      "Amazon CloudFront": 8.90,
      "Amazon Route 53": 0.50,
      "Amazon CloudWatch": 5.67,
      "Amazon Simple Notification Service": 2.34
    }
  }
}
```

## 🎯 What Gets Deployed

- **Lambda Function:** Your FastAPI app
- **API Gateway:** REST API endpoint
- **IAM Role:** Minimal permissions for Lambda
- **CloudFormation Stack:** Infrastructure as code

## 💰 Cost

- **Lambda:** Free tier (1M requests/month)
- **API Gateway:** Free tier (1M requests/month)
- **Total:** $0 for first 1M requests

## 🚨 Troubleshooting

### If SAM Build Fails
```bash
# Check Python version
python --version

# Install dependencies locally
pip install -r requirements.txt
```

### If Deploy Fails
```bash
# Check AWS credentials
aws sts get-caller-identity

# Check region
aws configure get region
```

## 🎉 Success!

Your AWS Cost Analyzer is now deployed and ready to save teams $1000s/month!

**API URL:** https://your-api-gateway-url.amazonaws.com/prod/
**Status:** Live and ready to analyze AWS costs!
