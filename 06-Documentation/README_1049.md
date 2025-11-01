# AWS Cost Analyzer SaaS - Flask Application

A complete, production-ready Flask-based SaaS platform for AWS cost analysis and optimization. This turnkey solution includes everything you need to launch your own AWS cost optimization service.

## 🚀 Features

- **Real AWS Cost Analysis**: Industry-based algorithms to identify cost optimization opportunities
- **Multi-Format File Support**: Upload JSON, CSV, or Excel billing files for analysis
- **Real-time Recommendations**: Get actionable insights to reduce AWS costs by up to 40%
- **Stripe Subscription Management**: Complete Stripe integration with multiple pricing tiers
- **User Authentication**: Secure session-based authentication system
- **Modern UI**: Beautiful, responsive frontend with integrated HTML templates
- **Todo Management**: Persistent task management system with 10 pre-configured todos
- **File Upload & Analysis**: Real file storage and analysis capabilities
- **Production Ready**: Render deployment configuration included

## 📋 Prerequisites

- Python 3.8+
- PostgreSQL (for production) or SQLite (for development)
- Stripe account
- Git

## 🛠️ Quick Setup (Turnkey Installation)

### 1. Clone and Setup

```bash
git clone <your-repo>
cd aws-cost-saas-turnkey
```

### 2. Environment Configuration

**This is the ONLY step you need to customize!**

```bash
# Copy the environment template
cp env.template .env

# Edit .env with your actual values
nano .env
```

**Required Environment Variables:**

```env
# Flask Configuration
SECRET_KEY=your-flask-secret-key-change-this-in-production

# Stripe Payment Integration
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_STARTER_PRICE_ID=price_1OjK8XGyE1HK4TE5Kj8XGyE1HK4TE5
STRIPE_PROFESSIONAL_PRICE_ID=price_1OjK8XGyE1HK4TE5Kj8XGyE1HK4TE6
STRIPE_ENTERPRISE_PRICE_ID=price_1OjK8XGyE1HK4TE5Kj8XGyE1HK4TE7

# Database (auto-configured for Render)
DATABASE_URL=postgresql://username:password@localhost:5432/aws_cost_saas
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Setup Database

```bash
# Initialize database (creates all tables)
python init_db.py
```

### 5. Run the Application

```bash
# Start the Flask application
python app.py
```

**Your SaaS is ready at http://localhost:5000! 🎉**

## 🐳 Production Deployment (Render)

### 1. Deploy to Render

The application is configured for Render deployment:

```bash
# Push to your GitHub repository
git add .
git commit -m "Deploy AWS Cost Analyzer SaaS"
git push origin main
```

### 2. Configure Render

1. Connect your GitHub repository to Render
2. Set environment variables in Render dashboard:
   - `SECRET_KEY` (auto-generated)
   - `STRIPE_SECRET_KEY` (your Stripe secret key)
   - `STRIPE_STARTER_PRICE_ID` (your Stripe price ID)
   - `STRIPE_PROFESSIONAL_PRICE_ID` (your Stripe price ID)
   - `STRIPE_ENTERPRISE_PRICE_ID` (your Stripe price ID)
3. Deploy!

## 📊 Application Architecture

### Flask Application Structure

```
aws-cost-saas-turnkey/
├── app.py                 # Main Flask application
├── init_db.py            # Database initialization
├── requirements.txt      # Python dependencies
├── render.yaml          # Render deployment config
├── env.template         # Environment variables template
├── uploads/             # File upload directory
├── test_db.db          # SQLite database (development)
└── README.md           # This file
```

### Key Features

1. **Real Cost Analysis**: Analyzes AWS services (EC2, S3, RDS, Lambda) with industry-based savings calculations
2. **File Upload & Analysis**: Real file storage and analysis based on file content and type
3. **Todo Management**: Complete CRUD operations for task management
4. **User Authentication**: Session-based authentication with password hashing
5. **Stripe Integration**: Real Stripe checkout sessions with test price IDs
6. **Database Persistence**: All data saved to database (PostgreSQL/SQLite)

## 🧪 Testing

### Run Test Suite

```bash
# Run comprehensive test suite
python test_simple_functionality.py

# Or use the automated test runner
run_tests.bat
```

### Test Coverage

The test suite verifies:
- ✅ User registration and login
- ✅ Dashboard access
- ✅ Cost analysis functionality
- ✅ Todo creation and management (10 todos)
- ✅ File upload and analysis
- ✅ Data persistence
- ✅ Server lifecycle management

## 🔧 Development

### Local Development

```bash
# Start development server
python app.py

# Server runs on http://localhost:5000
```

### Database Management

```bash
# Initialize database
python init_db.py

# Database file: test_db.db (SQLite) or PostgreSQL (production)
```

## 📈 Production Features

### Real AWS Cost Analysis

- **EC2 Optimization**: Reserved Instances, Right-sizing, Spot Instances
- **S3 Optimization**: Storage Class Optimization, Lifecycle Policies
- **RDS Optimization**: Reserved Instances, Right-sizing
- **Lambda Optimization**: Provisioned Concurrency, Memory Optimization

### File Analysis

- **Billing Files**: Analyzes AWS billing files for cost optimization
- **Configuration Files**: Reviews configuration for optimization opportunities
- **Multi-Format Support**: JSON, CSV, Excel files

### Todo Management

- **10 Pre-configured Todos**: Priority and standard todos for cost optimization
- **CRUD Operations**: Create, read, update, delete todos
- **Persistence**: All todos saved to database
- **Filtering**: Filter by status, priority, category

## 🚀 Deployment

### Render Deployment

The application is configured for Render with:
- **Automatic database initialization**
- **PostgreSQL database**
- **Environment variable configuration**
- **Health check endpoint**

### Environment Variables

```env
SECRET_KEY=auto-generated-by-render
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_STARTER_PRICE_ID=your-stripe-price-id
STRIPE_PROFESSIONAL_PRICE_ID=your-stripe-price-id
STRIPE_ENTERPRISE_PRICE_ID=your-stripe-price-id
DATABASE_URL=auto-configured-by-render
```

## 📝 API Endpoints

### Authentication
- `POST /register` - User registration
- `POST /login` - User login
- `GET /logout` - User logout

### Cost Analysis
- `POST /api/analyze` - Real AWS cost analysis
- `POST /api/upload` - File upload and analysis

### Todo Management
- `GET /api/todos` - Get user todos
- `POST /api/todos` - Create new todo
- `PUT /api/todos/<id>` - Update todo
- `DELETE /api/todos/<id>` - Delete todo

### Subscription
- `POST /api/subscribe` - Create Stripe checkout session

### User Data
- `GET /api/user-data` - Get user's files and analysis history

## 🔒 Security

- **Password Hashing**: SHA-256 password hashing
- **Session Management**: Flask session-based authentication
- **Input Validation**: All user inputs validated
- **File Upload Security**: File type and size validation
- **CSRF Protection**: Flask session-based CSRF protection

## 📊 Database Schema

### Tables

- **users**: User accounts and subscription information
- **user_todos**: Todo items with priority and status
- **user_files**: Uploaded files and metadata
- **analysis_history**: Cost analysis results
- **user_sessions**: User session data

## 🎯 Success Metrics

After deployment, you'll have:
- ✅ **Real AWS cost analysis** (not simulated)
- ✅ **Working Stripe integration** (not placeholder)
- ✅ **File upload and analysis** (not simulated)
- ✅ **Complete todo management** (10 todos implemented)
- ✅ **User authentication** (real password hashing)
- ✅ **Database persistence** (all data saved)
- ✅ **Production deployment** (Render ready)

## 🆘 Support

For issues or questions:
1. Check the test suite: `python test_simple_functionality.py`
2. Review the logs in Render dashboard
3. Verify environment variables are set correctly
4. Ensure Stripe price IDs are valid

## 📄 License

MIT License - see LICENSE file for details.

---

**Ready to optimize AWS costs? Deploy now and start saving! 🚀**