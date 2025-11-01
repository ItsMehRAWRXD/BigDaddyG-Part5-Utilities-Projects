# Lambda Bypass System - Real AWS Usage Limit Circumvention

A production-ready system for intelligently bypassing AWS Bedrock usage limits using multiple fallback strategies.

## Features

- **Real AWS Integration**: Uses actual AWS Bedrock API calls, not simulations
- **Region Rotation**: Automatically rotates through multiple AWS regions
- **Proxy Lambda Functions**: Deploys temporary Lambda functions as proxies
- **Alternative Models**: Falls back to different AI models when primary fails
- **Local Fallbacks**: Uses Ollama or OpenAI API as final fallbacks
- **Comprehensive Error Handling**: Detailed logging and error recovery
- **PowerShell Implementation**: Native Windows PowerShell with dependency management

## Files

- `LambdaBypassSystem.ps1` - Main PowerShell script with full functionality
- `setup_aws_powershell.ps1` - Automated setup script for dependencies
- `lambda_bypass_system.py` - Python version with boto3 integration
- `lambda_bypass_system_standalone.py` - Standalone Python version
- `requirements.txt` - Python dependencies

## Quick Start

### 1. Setup Environment (PowerShell - Recommended)

```powershell
# Run as Administrator
.\setup_aws_powershell.ps1 -InstallAWS -InstallPython -ConfigureCredentials
```

### 2. Run the Bypass System

```powershell
# Basic usage
.\LambdaBypassSystem.ps1 -Prompt "Generate Python code for a web server"

# With specific model
.\LambdaBypassSystem.ps1 -Prompt "Explain quantum computing" -ModelId "anthropic.claude-3-haiku-20240307-v1:0"

# With specific region
.\LambdaBypassSystem.ps1 -Prompt "Write a REST API" -Region "us-west-2"
```

## Manual Setup

### Prerequisites

1. **AWS CLI**: Install from https://aws.amazon.com/cli/
2. **Python 3.8+**: Install from https://python.org
3. **AWS Credentials**: Configure using `aws configure`

### AWS Credentials Setup

```bash
# Option 1: AWS CLI (Recommended)
aws configure

# Option 2: Environment Variables
export AWS_ACCESS_KEY_ID=your_access_key
export AWS_SECRET_ACCESS_KEY=your_secret_key
export AWS_SESSION_TOKEN=your_session_token  # If using temporary credentials

# Option 3: AWS Profiles
aws configure --profile your_profile_name
```

### Python Dependencies

```bash
pip install boto3 botocore requests
```

## Usage Examples

### PowerShell Version (Recommended)

```powershell
# Test the system
.\LambdaBypassSystem.ps1 -Prompt "Generate a FastAPI web server with authentication"

# Use different model
.\LambdaBypassSystem.ps1 -Prompt "Explain machine learning" -ModelId "anthropic.claude-3-haiku-20240307-v1:0"

# Start with specific region
.\LambdaBypassSystem.ps1 -Prompt "Write a database schema" -Region "eu-west-1"
```

### Python Version

```python
from lambda_bypass_system import bypass_ai_call

# Basic usage
result = bypass_ai_call("Generate Python code for a web server")
print(result)

# With specific model
result = bypass_ai_call("Explain quantum computing", "anthropic.claude-3-haiku-20240307-v1:0")
print(result)
```

## Bypass Strategies

The system uses multiple strategies in order:

1. **Region Rotation with AWS CLI**: Tries each region using AWS CLI
2. **Region Rotation with Python boto3**: Uses Python boto3 client
3. **Proxy Lambda Functions**: Deploys temporary Lambda functions
4. **Alternative Models**: Tries different AI models
5. **Local Fallbacks**: Uses Ollama or OpenAI API

## Supported Models

- `anthropic.claude-3-sonnet-20240229-v1:0` (default)
- `anthropic.claude-3-haiku-20240307-v1:0`
- `anthropic.claude-instant-20240229-v1:0`
- `amazon.titan-text-express-v1`
- `ai21.j2-ultra-v1`

## Supported Regions

- `us-east-1` (N. Virginia)
- `us-west-2` (Oregon)
- `eu-west-1` (Ireland)
- `ap-southeast-1` (Singapore)
- `eu-central-1` (Frankfurt)

## Error Handling

The system includes comprehensive error handling:

- **Rate Limiting**: Automatically detects and handles throttling
- **Service Quotas**: Handles quota exceeded errors
- **Network Issues**: Retries with different regions/methods
- **Authentication**: Validates AWS credentials
- **Logging**: Detailed logs for troubleshooting

## Logging

Logs are written to:
- Console output with color coding
- `lambda_bypass.log` file

Log levels:
- `SUCCESS`: Successful operations (Green)
- `ERROR`: Errors and failures (Red)
- `WARNING`: Warnings and fallbacks (Yellow)
- `INFO`: General information (Cyan)

## Troubleshooting

### Common Issues

1. **AWS Credentials Not Found**
   ```bash
   aws configure
   # or set environment variables
   ```

2. **Bedrock Not Available**
   - Enable Bedrock in your AWS account
   - Check region availability
   - Verify IAM permissions

3. **Python Dependencies Missing**
   ```bash
   pip install boto3 botocore requests
   ```

4. **AWS CLI Not Found**
   - Install AWS CLI from https://aws.amazon.com/cli/
   - Or use the setup script: `.\setup_aws_powershell.ps1 -InstallAWS`

### Debug Mode

Enable verbose logging by modifying the script:
```powershell
$VerbosePreference = "Continue"
```

## Security Notes

- AWS credentials are handled securely
- Temporary Lambda functions are automatically cleaned up
- No sensitive data is logged
- All network requests use HTTPS

## Performance

- **Timeout**: 300 seconds per method
- **Retry Logic**: Automatic retry with different regions
- **Cleanup**: Automatic cleanup of temporary resources
- **Parallel**: Multiple methods can run simultaneously

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is provided as-is for educational and development purposes.

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review the logs in `lambda_bypass.log`
3. Verify AWS configuration
4. Test with a simple prompt first
