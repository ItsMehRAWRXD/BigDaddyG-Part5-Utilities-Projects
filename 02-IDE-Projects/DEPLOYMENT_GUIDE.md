# Deployment Guide

## Multi-AI Development Platform Deployment

This guide provides comprehensive instructions for deploying the Multi-AI Development Platform to various environments.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Environment Setup](#environment-setup)
- [Local Development](#local-development)
- [Staging Deployment](#staging-deployment)
- [Production Deployment](#production-deployment)
- [Docker Deployment](#docker-deployment)
- [Cloud Deployment](#cloud-deployment)
- [Monitoring & Maintenance](#monitoring--maintenance)
- [Troubleshooting](#troubleshooting)

## 🔧 Prerequisites

### System Requirements
- **Node.js**: 16.0.0 or higher
- **Memory**: Minimum 2GB RAM (4GB+ recommended)
- **Storage**: 10GB+ available space
- **Network**: Stable internet connection for API calls

### External Services
- **Database**: PostgreSQL 12+ or SQLite for development
- **AI Providers**: API keys for desired providers
- **Payment Processing**: Stripe account (for production)
- **Email Service**: SMTP configuration for notifications

### Required API Keys
- Kimi API Key (Moonshot AI)
- OpenAI API Key (ChatGPT)
- Anthropic API Key (Claude)
- Google API Key (Gemini)
- Amazon Q API Key (optional)

## 🌍 Environment Setup

### 1. Clone Repository
```bash
# Clone or copy project files
cd d:\
# Ensure all project files are present
```

### 2. Install Dependencies
```bash
# Install Node.js if not present
# Download from https://nodejs.org/en/download/

# Install project dependencies
npm install
```

### 3. Environment Configuration
```bash
# Copy environment template
copy .env.example .env

# Edit environment variables
notepad .env
```

### 4. Database Setup

#### PostgreSQL (Recommended for Production)
```sql
-- Create database
CREATE DATABASE multi_ai_platform;

-- Create user
CREATE USER platform_user WITH PASSWORD 'secure_password';

-- Grant permissions
GRANT ALL PRIVILEGES ON DATABASE multi_ai_platform TO platform_user;
```

#### SQLite (Development)
```bash
# Database will be created automatically
# No additional setup required
```

## 🏠 Local Development

### Quick Start
```bash
# Start development server
npm start

# Enable auto-reload
npm run reload

# Run tests
npm test
```

### Development Configuration
```env
# .env for development
NODE_ENV=development
PORT=3000
LOG_LEVEL=debug

# Use SQLite for development
# DATABASE_URL=sqlite://./data/app.db

# Development API keys (use test keys)
KIMI_API_KEY=your_dev_kimi_key
OPENAI_API_KEY=your_dev_openai_key
```

### Development Features
- **Hot Reload**: Automatic restart on file changes
- **Debug Logging**: Detailed console output
- **Test Database**: Isolated development data
- **Mock Services**: Fallback for unavailable APIs

## 🚀 Staging Deployment

### 1. Staging Environment Setup
```bash
# Create staging directory
mkdir staging
cd staging

# Copy project files
cp -r ../project/* .

# Install production dependencies
npm install --production
```

### 2. Staging Configuration
```env
# .env for staging
NODE_ENV=staging
PORT=3001
LOG_LEVEL=info

# Use PostgreSQL for staging
DATABASE_URL=postgresql://user:password@staging-db:5432/multi_ai_platform

# Staging API keys
KIMI_API_KEY=your_staging_kimi_key
OPENAI_API_KEY=your_staging_openai_key
```

### 3. Deploy to Staging
```bash
# Build application
npm run build

# Start staging server
npm run start:staging

# Run staging tests
npm run test:staging
```

### 4. Staging Validation
```bash
# Health check
curl http://staging-server:3001/api/health

# Run integration tests
npm run test:integration

# Performance testing
npm run test:performance
```

## 🏭 Production Deployment

### 1. Production Environment Setup

#### Server Requirements
- **OS**: Ubuntu 20.04+ or CentOS 8+
- **CPU**: 4+ cores
- **RAM**: 8GB+ 
- **Storage**: 50GB+ SSD
- **Network**: 1Gbps connection

#### Security Setup
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# Configure firewall
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

### 2. Production Configuration
```env
# .env for production
NODE_ENV=production
PORT=3000
LOG_LEVEL=warn

# Production database
DATABASE_URL=postgresql://prod_user:secure_password@localhost:5432/multi_ai_platform

# Production API keys
KIMI_API_KEY=your_prod_kimi_key
OPENAI_API_KEY=your_prod_openai_key
ANTHROPIC_API_KEY=your_prod_anthropic_key
GOOGLE_API_KEY=your_prod_google_key

# Stripe production keys
STRIPE_SECRET_KEY=sk_live_your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret

# SMTP configuration
SMTP_HOST=smtp.your-provider.com
SMTP_PORT=587
SMTP_USER=your_email@your-domain.com
SMTP_PASS=your_email_password
```

### 3. Database Migration
```bash
# Run database migrations
npm run migrate

# Seed initial data
npm run seed

# Verify database setup
npm run db:verify
```

### 4. Production Deployment
```bash
# Pre-deployment checks
npm run pre-deploy

# Build production bundle
npm run build:production

# Start production server
npm run start:production

# Post-deployment verification
npm run post-deploy
```

### 5. Process Management
```bash
# Install PM2
npm install -g pm2

# Start with PM2
pm2 start ai-copilot-server-optimized.js --name "multi-ai-platform"

# Save PM2 configuration
pm2 save

# Setup PM2 startup
pm2 startup
```

## 🐳 Docker Deployment

### 1. Dockerfile
```dockerfile
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application files
COPY . .

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# Change ownership
RUN chown -R nextjs:nodejs /app
USER nextjs

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/api/health || exit 1

# Start application
CMD ["node", "ai-copilot-server-optimized.js"]
```

### 2. Docker Compose
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://user:password@db:5432/multi_ai_platform
    env_file:
      - .env
    depends_on:
      - db
    restart: unless-stopped

  db:
    image: postgres:14
    environment:
      POSTGRES_DB: multi_ai_platform
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - app
    restart: unless-stopped

volumes:
  postgres_data:
```

### 3. Docker Deployment Commands
```bash
# Build Docker image
docker build -t multi-ai-platform .

# Run with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f

# Scale application
docker-compose up -d --scale app=3
```

## ☁️ Cloud Deployment

### AWS Deployment

#### 1. EC2 Setup
```bash
# Launch EC2 instance
# Instance type: t3.medium or larger
# OS: Ubuntu 20.04 LTS
# Security groups: HTTP (80), HTTPS (443), SSH (22)
```

#### 2. RDS Database
```bash
# Create RDS PostgreSQL instance
# Engine: PostgreSQL 14
# Instance class: db.t3.micro (for testing)
# Storage: 20GB GP2
# Security group: Allow inbound on port 5432 from EC2
```

#### 3. Application Deployment
```bash
# Connect to EC2 instance
ssh -i your-key.pem ubuntu@your-ec2-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone and setup application
git clone your-repo-url
cd multi-ai-platform
npm install --production

# Configure environment
cp .env.example .env
nano .env

# Start application
pm2 start ai-copilot-server-optimized.js --name "multi-ai-platform"
```

### Azure Deployment

#### 1. App Service Setup
```bash
# Create App Service
az webapp create \
  --resource-group myResourceGroup \
  --plan myAppServicePlan \
  --name myMultiAIPlatform \
  --runtime "NODE|18-lts"
```

#### 2. Database Setup
```bash
# Create PostgreSQL database
az postgres server create \
  --resource-group myResourceGroup \
  --name myPostgresServer \
  --admin-user myadmin \
  --admin-password myPassword \
  --sku-name GP_Gen5_2
```

### Google Cloud Deployment

#### 1. App Engine Setup
```yaml
# app.yaml
runtime: nodejs18

env_variables:
  NODE_ENV: production
  DATABASE_URL: postgresql://user:password@/database?host=/cloudsql/project:region:instance

automatic_scaling:
  min_instances: 1
  max_instances: 10
```

#### 2. Cloud SQL Setup
```bash
# Create Cloud SQL instance
gcloud sql instances create multi-ai-platform \
  --database-version=POSTGRES_14 \
  --tier=db-f1-micro \
  --region=us-central1
```

## 📊 Monitoring & Maintenance

### 1. Application Monitoring
```bash
# Install monitoring tools
npm install -g pm2-logrotate

# Configure log rotation
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 30
```

### 2. Health Checks
```bash
# Automated health checks
curl -f http://localhost:3000/api/health || alert

# Database health
psql $DATABASE_URL -c "SELECT 1;" || alert

# API provider health
curl -f http://localhost:3000/api/providers || alert
```

### 3. Backup Strategy
```bash
# Database backup
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d_%H%M%S).sql

# Application backup
tar -czf app_backup_$(date +%Y%m%d_%H%M%S).tar.gz /path/to/app

# Automated backups (cron)
0 2 * * * /path/to/backup_script.sh
```

### 4. Log Management
```bash
# Centralized logging with ELK stack
# Or use cloud logging services

# Log aggregation
docker-compose logs -f app > app.log

# Log analysis
grep "ERROR" app.log | tail -100
```

## 🛠️ Troubleshooting

### Common Issues

#### 1. Node.js Not Found
```bash
# Solution: Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version
npm --version
```

#### 2. Database Connection Failed
```bash
# Check database status
systemctl status postgresql

# Verify connection string
echo $DATABASE_URL

# Test connection
psql $DATABASE_URL -c "SELECT 1;"
```

#### 3. API Key Errors
```bash
# Verify API keys in .env file
grep "API_KEY" .env

# Test API connectivity
curl -H "Authorization: Bearer $KIMI_API_KEY" \
     https://api.moonshot.cn/v1/models
```

#### 4. Port Already in Use
```bash
# Find process using port
lsof -i :3000

# Kill process
kill -9 PID

# Or change port in .env
echo "PORT=3001" >> .env
```

#### 5. Memory Issues
```bash
# Check memory usage
free -h
ps aux --sort=-%mem | head

# Increase Node.js memory limit
node --max-old-space-size=4096 ai-copilot-server-optimized.js
```

### Performance Optimization

#### 1. Database Optimization
```sql
-- Add indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_sessions_created_at ON sessions(created_at);

-- Analyze query performance
EXPLAIN ANALYZE SELECT * FROM users WHERE email = 'test@example.com';
```

#### 2. Caching
```bash
# Enable Redis caching
npm install redis

# Configure cache in application
REDIS_URL=redis://localhost:6379
```

#### 3. Load Balancing
```nginx
# nginx.conf
upstream multi_ai_platform {
    server 127.0.0.1:3000;
    server 127.0.0.1:3001;
    server 127.0.0.1:3002;
}

server {
    listen 80;
    location / {
        proxy_pass http://multi_ai_platform;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 🔐 Security Considerations

### 1. Environment Security
```bash
# Secure .env file
chmod 600 .env
chown root:root .env

# Use secrets management
# AWS Secrets Manager, Azure Key Vault, etc.
```

### 2. Network Security
```bash
# Configure firewall
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw deny 3000/tcp

# Use HTTPS
certbot --nginx -d your-domain.com
```

### 3. Database Security
```sql
-- Create restricted user
CREATE USER app_user WITH PASSWORD 'secure_password';
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO app_user;
```

## 📈 Scaling Considerations

### Horizontal Scaling
```bash
# Multiple application instances
pm2 start ai-copilot-server-optimized.js -i 4

# Load balancer configuration
# Use nginx, HAProxy, or cloud load balancers
```

### Database Scaling
```bash
# Read replicas for read-heavy workloads
# Connection pooling with pgbouncer
# Database sharding for large datasets
```

### Caching Strategy
```bash
# Redis for session storage
# CDN for static assets
# Application-level caching
```

---

**Deployment Status**: ✅ Production-ready  
**Last Updated**: 2024-01-01  
**Supported Platforms**: Linux, Windows, macOS, Docker, Cloud