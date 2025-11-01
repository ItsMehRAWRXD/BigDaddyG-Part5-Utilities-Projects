# Multi-AI Development Platform

A comprehensive, self-managing development platform that integrates multiple AI providers (Kimi, ChatGPT, Claude, Gemini, Amazon Q) with real-time code execution, security management, and automated deployment capabilities.

## 🚀 Features

### Core Capabilities
- **Multi-AI Provider Integration**: Seamlessly switch between Kimi, ChatGPT, Claude, Gemini, and Amazon Q
- **Real-Time Code Execution**: Execute JavaScript, Python, Java, and C++ code with live results
- **Advanced Security**: Encrypted API key management with automatic rotation
- **Database Operations**: PostgreSQL with SQLite fallback for reliable data persistence
- **Payment Integration**: Stripe integration for subscription management
- **Self-Management**: Auto-detection and immediate usage of existing files

### Performance & Reliability
- **Circuit Breaker Pattern**: Automatic failover and recovery
- **Rate Limiting**: Built-in protection against API abuse
- **LRU Caching**: Optimized response caching for better performance
- **Error Handling**: Comprehensive error management with log rotation
- **Monitoring**: Real-time performance metrics and health checks

### Development Tools
- **Code Compilation**: Support for multiple programming languages
- **Asset Management**: Local asset loading and tracking
- **Session Management**: Persistent session state across restarts
- **Auto-Reload**: Automatic detection and application of changes

## 📋 Prerequisites

- Node.js 16+ (Download from [nodejs.org](https://nodejs.org/en/download/))
- API keys for desired AI providers
- PostgreSQL database (optional, SQLite fallback included)

## 🛠️ Installation

### 1. Clone and Setup
```bash
# Navigate to project directory
cd d:\

# Run setup script (installs Node.js if needed)
.\setup_platform.bat
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
```bash
# Copy environment template
copy .env.example .env

# Edit .env file with your API keys
notepad .env
```

### 4. Database Setup (Optional)
```bash
# For PostgreSQL (recommended for production)
# Set DATABASE_URL in .env file

# For SQLite (development)
# Database will be created automatically
```

## 🚀 Quick Start

### Start the Server
```bash
npm start
```

### Access the Platform
- **Web Interface**: http://localhost:3000
- **API Endpoints**: http://localhost:3000/api/
- **Monitoring Dashboard**: http://localhost:3000/monitoring

### Self-Management Features
```bash
# Enable auto-reload
npm run reload

# Self-management mode
npm run self-manage

# Restart system
npm run restart
```

## 🔧 Configuration

### Environment Variables
```env
# Server Configuration
PORT=3000

# AI Provider API Keys
KIMI_API_KEY=your_kimi_api_key
OPENAI_API_KEY=your_openai_api_key
ANTHROPIC_API_KEY=your_anthropic_api_key
GOOGLE_API_KEY=your_google_api_key
AMAZON_Q_API_KEY=your_amazon_q_api_key

# Database Configuration
DATABASE_URL=postgresql://user:password@host:port/database

# Stripe Configuration
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

# SMTP Configuration
SMTP_HOST=smtp.your-provider.com
SMTP_PORT=587
SMTP_USER=your_email@example.com
SMTP_PASS=your_email_password
```

### API Provider Configuration
Each AI provider is configured with:
- **Rate Limiting**: Prevents API abuse
- **Retry Logic**: Automatic retry on failures
- **Circuit Breaker**: Failover protection
- **Response Caching**: Optimized performance

## 📊 Monitoring & Logging

### Real-Time Monitoring
- **Performance Metrics**: Response times, success rates
- **API Usage**: Token consumption, rate limits
- **Error Tracking**: Categorized error logging
- **System Health**: Resource usage, uptime

### Log Management
- **Automatic Rotation**: Prevents log file bloat
- **Categorized Logs**: API, security, system logs
- **Error Aggregation**: Centralized error reporting

## 🔒 Security Features

### API Key Management
- **Encrypted Storage**: All API keys encrypted at rest
- **Automatic Rotation**: Regular key rotation for security
- **Access Control**: Role-based access management

### Data Protection
- **Input Sanitization**: Prevents injection attacks
- **Rate Limiting**: DDoS protection
- **CORS Configuration**: Secure cross-origin requests

## 🧪 Testing

### Run Test Suite
```bash
# Unit tests
npm run test

# Integration tests
npm run test:integration

# Security tests
npm run test:security

# Performance tests
npm run test:performance
```

### Manual Testing
1. **API Endpoints**: Test all endpoints with various inputs
2. **Code Execution**: Verify code compilation and execution
3. **Error Handling**: Test error scenarios and recovery
4. **Security**: Verify authentication and authorization

## 🚀 Deployment

### Production Deployment
```bash
# Pre-deployment checks
npm run pre-deploy

# Deploy to production
npm run deploy

# Post-deployment monitoring
npm run post-deploy
```

### Docker Deployment
```bash
# Build Docker image
docker build -t multi-ai-platform .

# Run container
docker run -p 3000:3000 --env-file .env multi-ai-platform
```

## 🔄 Self-Management System

The platform includes a comprehensive self-management system:

### Immediate File Usage
- **Auto-Detection**: Automatically finds and uses existing files
- **No Recreation**: Builds upon existing work instead of starting fresh
- **Priority System**: Uses optimized/enhanced versions when available

### Auto-Reload Capabilities
- **Change Detection**: Monitors files and rules for changes
- **Immediate Application**: Changes take effect without manual restart
- **State Preservation**: Maintains context across reloads

### Rule Management
- **Dynamic Rules**: Modify rules and reload immediately
- **Multiple Providers**: Support for Cursor and AmazonQ rules
- **Version Control**: Track rule changes and history

## 📚 API Documentation

### Core Endpoints
- `POST /api/chat` - AI chat interface
- `POST /api/compile` - Code compilation
- `GET /api/health` - System health check
- `GET /api/metrics` - Performance metrics

### Authentication
- API key-based authentication
- Rate limiting per key
- Request logging and monitoring

## 🛠️ Development

### Project Structure
```
├── ai-copilot-server-optimized.js    # Main server
├── database.js                       # Database abstraction
├── api_key_manager.js                # Security management
├── error_handler.js                  # Error management
├── kimi_api_enhanced.js              # Enhanced API client
├── stripe-integration.js             # Payment processing
├── monitoring_dashboard.html         # Monitoring UI
├── enhanced_copilot_manager.js       # Self-management
└── verification_system.js            # Verification tools
```

### Adding New Features
1. Create feature branch
2. Implement with proper error handling
3. Add tests and documentation
4. Update configuration as needed
5. Deploy and monitor

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests and documentation
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

### Common Issues
- **Node.js not found**: Run `setup_platform.bat`
- **API key errors**: Verify keys in `.env` file
- **Database connection**: Check `DATABASE_URL` configuration
- **Port conflicts**: Change `PORT` in `.env` file

### Getting Help
- Check the troubleshooting guide
- Review error logs in `logs/` directory
- Run verification system: `node verification_system.js`
- Check monitoring dashboard for system status

## 🎯 Roadmap

### Upcoming Features
- [ ] WebSocket support for real-time updates
- [ ] Advanced code analysis and suggestions
- [ ] Multi-language IDE integration
- [ ] Cloud deployment automation
- [ ] Advanced security scanning
- [ ] Performance optimization tools

### Long-term Goals
- [ ] Distributed processing
- [ ] Machine learning integration
- [ ] Advanced analytics dashboard
- [ ] Enterprise security features
- [ ] Multi-tenant support

---

**Status**: ✅ Production-ready with comprehensive testing and monitoring
**Last Updated**: 2025-01-27
**Version**: 1.0.0