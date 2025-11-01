require('dotenv').config();

const config = {
    // Server Configuration
    PORT: process.env.PORT || 3000,
    HOST: process.env.HOST || 'localhost',
    NODE_ENV: process.env.NODE_ENV || 'development',
    
    // API Keys
    API_KEYS: {
        kimi: process.env.KIMI_API_KEY,
        chatgpt: process.env.OPENAI_API_KEY,
        claude: process.env.ANTHROPIC_API_KEY,
        gemini: process.env.GOOGLE_API_KEY,
        amazonq: process.env.AMAZON_Q_API_KEY || 'local'
    },
    
    // Rate Limiting
    RATE_LIMIT: parseInt(process.env.RATE_LIMIT) || 100,
    RATE_WINDOW: parseInt(process.env.RATE_WINDOW) || 60000,
    
    // Request Configuration
    REQUEST_TIMEOUT: parseInt(process.env.REQUEST_TIMEOUT) || 30000,
    MAX_MESSAGE_LENGTH: parseInt(process.env.MAX_MESSAGE_LENGTH) || 4000,
    MAX_CODE_LENGTH: parseInt(process.env.MAX_CODE_LENGTH) || 10000,
    
    // Logging
    LOG_LEVEL: process.env.LOG_LEVEL || 'info',
    
    // File Paths
    TEMP_DIR: process.env.TEMP_DIR || 'temp',
    LOG_DIR: process.env.LOG_DIR || 'logs',
    
    // Database (if needed)
    DATABASE_URL: process.env.DATABASE_URL,
    
    // External Services
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
    SMTP_HOST: process.env.SMTP_HOST,
    SMTP_PORT: process.env.SMTP_PORT,
    SMTP_USER: process.env.SMTP_USER,
    SMTP_PASS: process.env.SMTP_PASS
};

// Validation
const requiredEnvVars = ['KIMI_API_KEY', 'OPENAI_API_KEY', 'ANTHROPIC_API_KEY', 'GOOGLE_API_KEY'];
const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0 && config.NODE_ENV === 'production') {
    console.warn(`Warning: Missing environment variables: ${missingVars.join(', ')}`);
}

module.exports = config;
