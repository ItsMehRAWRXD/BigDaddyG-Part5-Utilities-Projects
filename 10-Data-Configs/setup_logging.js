#!/usr/bin/env node

/**
 * Logging Infrastructure Setup
 * Sets up comprehensive logging system with rotation, monitoring, and analysis
 */

const fs = require('fs');
const path = require('path');

class LoggingSetup {
    constructor() {
        this.logDirectories = [
            'logs',
            'logs/application',
            'logs/error',
            'logs/access',
            'logs/performance',
            'logs/security',
            'logs/audit'
        ];
        
        this.logFiles = [
            'logs/application/app.log',
            'logs/error/error.log',
            'logs/access/access.log',
            'logs/performance/performance.log',
            'logs/security/security.log',
            'logs/audit/audit.log'
        ];
        
        this.results = {
            created: 0,
            failed: 0,
            warnings: 0
        };
    }

    async setup() {
        console.log('📝 LOGGING INFRASTRUCTURE SETUP');
        console.log('='.repeat(50));
        
        // Create log directories
        await this.createLogDirectories();
        
        // Create log files
        await this.createLogFiles();
        
        // Create log configuration
        await this.createLogConfig();
        
        // Create log rotation script
        await this.createLogRotationScript();
        
        // Create log analysis tools
        await this.createLogAnalysisTools();
        
        // Create monitoring setup
        await this.createLogMonitoring();
        
        // Display results
        this.displayResults();
    }

    async createLogDirectories() {
        console.log('\n📁 CREATING LOG DIRECTORIES...');
        
        for (const dir of this.logDirectories) {
            try {
                if (!fs.existsSync(dir)) {
                    fs.mkdirSync(dir, { recursive: true });
                    console.log(`✅ Created directory: ${dir}`);
                    this.results.created++;
                } else {
                    console.log(`✅ Directory exists: ${dir}`);
                }
            } catch (error) {
                console.log(`❌ Failed to create directory ${dir}:`, error.message);
                this.results.failed++;
            }
        }
    }

    async createLogFiles() {
        console.log('\n📄 CREATING LOG FILES...');
        
        for (const file of this.logFiles) {
            try {
                if (!fs.existsSync(file)) {
                    fs.writeFileSync(file, '');
                    console.log(`✅ Created log file: ${file}`);
                    this.results.created++;
                } else {
                    console.log(`✅ Log file exists: ${file}`);
                }
            } catch (error) {
                console.log(`❌ Failed to create log file ${file}:`, error.message);
                this.results.failed++;
            }
        }
    }

    async createLogConfig() {
        console.log('\n⚙️  CREATING LOG CONFIGURATION...');
        
        const logConfig = {
            "version": "1.0.0",
            "loggers": {
                "application": {
                    "level": "info",
                    "file": "logs/application/app.log",
                    "maxSize": "10MB",
                    "maxFiles": 5,
                    "format": "json"
                },
                "error": {
                    "level": "error",
                    "file": "logs/error/error.log",
                    "maxSize": "5MB",
                    "maxFiles": 10,
                    "format": "json"
                },
                "access": {
                    "level": "info",
                    "file": "logs/access/access.log",
                    "maxSize": "20MB",
                    "maxFiles": 3,
                    "format": "combined"
                },
                "performance": {
                    "level": "info",
                    "file": "logs/performance/performance.log",
                    "maxSize": "15MB",
                    "maxFiles": 5,
                    "format": "json"
                },
                "security": {
                    "level": "warn",
                    "file": "logs/security/security.log",
                    "maxSize": "5MB",
                    "maxFiles": 10,
                    "format": "json"
                },
                "audit": {
                    "level": "info",
                    "file": "logs/audit/audit.log",
                    "maxSize": "10MB",
                    "maxFiles": 7,
                    "format": "json"
                }
            },
            "rotation": {
                "enabled": true,
                "schedule": "0 0 * * *",  // Daily at midnight
                "compress": true,
                "retention": "30d"
            },
            "monitoring": {
                "enabled": true,
                "alerts": {
                    "errorRate": 0.1,
                    "diskUsage": 0.8,
                    "logSize": "100MB"
                }
            }
        };
        
        try {
            fs.writeFileSync('config/logging.json', JSON.stringify(logConfig, null, 2));
            console.log('✅ Log configuration created: config/logging.json');
            this.results.created++;
        } catch (error) {
            console.log('❌ Failed to create log configuration:', error.message);
            this.results.failed++;
        }
    }

    async createLogRotationScript() {
        console.log('\n🔄 CREATING LOG ROTATION SCRIPT...');
        
        const rotationScript = `#!/bin/bash

# Log Rotation Script for Multi-AI Copilot Platform
# Runs daily to rotate and compress log files

LOG_DIR="logs"
DATE=$(date +%Y%m%d)
RETENTION_DAYS=30

echo "Starting log rotation at $(date)"

# Function to rotate log file
rotate_log() {
    local log_file="$1"
    local max_files="$2"
    
    if [ -f "$log_file" ]; then
        # Compress current log
        gzip -c "$log_file" > "${log_file}.${DATE}.gz"
        
        # Clear current log
        > "$log_file"
        
        # Remove old compressed logs
        find "$(dirname "$log_file")" -name "$(basename "$log_file").*.gz" -mtime +$max_files -delete
        
        echo "Rotated: $log_file"
    fi
}

# Rotate application logs
rotate_log "logs/application/app.log" 5
rotate_log "logs/error/error.log" 10
rotate_log "logs/access/access.log" 3
rotate_log "logs/performance/performance.log" 5
rotate_log "logs/security/security.log" 10
rotate_log "logs/audit/audit.log" 7

# Clean up old files
find "$LOG_DIR" -name "*.gz" -mtime +$RETENTION_DAYS -delete

echo "Log rotation completed at $(date)"
`;

        try {
            fs.writeFileSync('scripts/rotate_logs.sh', rotationScript);
            console.log('✅ Log rotation script created: scripts/rotate_logs.sh');
            this.results.created++;
        } catch (error) {
            console.log('❌ Failed to create log rotation script:', error.message);
            this.results.failed++;
        }
    }

    async createLogAnalysisTools() {
        console.log('\n🔍 CREATING LOG ANALYSIS TOOLS...');
        
        const logAnalyzer = `#!/usr/bin/env node

/**
 * Log Analysis Tool
 * Analyzes log files for patterns, errors, and performance metrics
 */

const fs = require('fs');
const path = require('path');

class LogAnalyzer {
    constructor() {
        this.logDir = 'logs';
        this.results = {
            totalLogs: 0,
            errors: 0,
            warnings: 0,
            info: 0,
            patterns: {},
            performance: {}
        };
    }

    async analyze() {
        console.log('🔍 LOG ANALYSIS STARTING');
        console.log('='.repeat(50));
        
        await this.analyzeLogFiles();
        await this.findPatterns();
        await this.analyzePerformance();
        await this.generateReport();
    }

    async analyzeLogFiles() {
        const logFiles = [
            'logs/application/app.log',
            'logs/error/error.log',
            'logs/access/access.log',
            'logs/performance/performance.log',
            'logs/security/security.log'
        ];

        for (const logFile of logFiles) {
            if (fs.existsSync(logFile)) {
                const content = fs.readFileSync(logFile, 'utf8');
                const lines = content.split('\\n').filter(line => line.trim());
                
                this.results.totalLogs += lines.length;
                
                for (const line of lines) {
                    if (line.includes('"level":"error"')) this.results.errors++;
                    else if (line.includes('"level":"warn"')) this.results.warnings++;
                    else if (line.includes('"level":"info"')) this.results.info++;
                }
                
                console.log(\`📊 \${logFile}: \${lines.length} entries\`);
            }
        }
    }

    async findPatterns() {
        console.log('\\n🔍 ANALYZING PATTERNS...');
        
        const patterns = {
            'API Errors': /API.*error/i,
            'Rate Limiting': /rate.*limit/i,
            'Authentication': /auth.*fail/i,
            'Performance': /slow.*response/i,
            'Security': /security.*alert/i
        };

        for (const [name, pattern] of Object.entries(patterns)) {
            let count = 0;
            const logFiles = ['logs/error/error.log', 'logs/application/app.log'];
            
            for (const logFile of logFiles) {
                if (fs.existsSync(logFile)) {
                    const content = fs.readFileSync(logFile, 'utf8');
                    const matches = content.match(new RegExp(pattern.source, 'gi'));
                    if (matches) count += matches.length;
                }
            }
            
            this.results.patterns[name] = count;
            console.log(\`📈 \${name}: \${count} occurrences\`);
        }
    }

    async analyzePerformance() {
        console.log('\\n⚡ ANALYZING PERFORMANCE...');
        
        const perfLog = 'logs/performance/performance.log';
        if (fs.existsSync(perfLog)) {
            const content = fs.readFileSync(perfLog, 'utf8');
            const lines = content.split('\\n').filter(line => line.trim());
            
            let totalResponseTime = 0;
            let responseCount = 0;
            
            for (const line of lines) {
                try {
                    const log = JSON.parse(line);
                    if (log.responseTime) {
                        totalResponseTime += log.responseTime;
                        responseCount++;
                    }
                } catch (e) {
                    // Skip invalid JSON
                }
            }
            
            if (responseCount > 0) {
                this.results.performance.averageResponseTime = totalResponseTime / responseCount;
                this.results.performance.totalRequests = responseCount;
            }
            
            console.log(\`📊 Average Response Time: \${this.results.performance.averageResponseTime?.toFixed(2) || 0}ms\`);
            console.log(\`📊 Total Requests: \${this.results.performance.totalRequests || 0}\`);
        }
    }

    async generateReport() {
        console.log('\\n📋 GENERATING REPORT...');
        
        const report = {
            timestamp: new Date().toISOString(),
            summary: {
                totalLogs: this.results.totalLogs,
                errors: this.results.errors,
                warnings: this.results.warnings,
                info: this.results.info
            },
            patterns: this.results.patterns,
            performance: this.results.performance
        };
        
        fs.writeFileSync('logs/analysis_report.json', JSON.stringify(report, null, 2));
        console.log('✅ Analysis report saved: logs/analysis_report.json');
    }
}

// Run analysis
if (require.main === module) {
    const analyzer = new LogAnalyzer();
    analyzer.analyze().catch(console.error);
}

module.exports = LogAnalyzer;
`;

        try {
            fs.writeFileSync('tools/log_analyzer.js', logAnalyzer);
            console.log('✅ Log analyzer created: tools/log_analyzer.js');
            this.results.created++;
        } catch (error) {
            console.log('❌ Failed to create log analyzer:', error.message);
            this.results.failed++;
        }
    }

    async createLogMonitoring() {
        console.log('\n📊 CREATING LOG MONITORING...');
        
        const monitoringScript = `#!/usr/bin/env node

/**
 * Log Monitoring Script
 * Monitors log files for real-time analysis and alerting
 */

const fs = require('fs');
const path = require('path');

class LogMonitor {
    constructor() {
        this.watchers = new Map();
        this.alerts = {
            errorRate: 0.1,
            diskUsage: 0.8,
            logSize: 100 * 1024 * 1024 // 100MB
        };
    }

    start() {
        console.log('📊 LOG MONITORING STARTED');
        console.log('='.repeat(50));
        
        this.monitorLogFiles();
        this.monitorDiskUsage();
        this.setupAlerts();
    }

    monitorLogFiles() {
        const logFiles = [
            'logs/error/error.log',
            'logs/application/app.log',
            'logs/security/security.log'
        ];

        for (const logFile of logFiles) {
            if (fs.existsSync(logFile)) {
                this.watchLogFile(logFile);
            }
        }
    }

    watchLogFile(logFile) {
        const watcher = fs.watch(logFile, (eventType) => {
            if (eventType === 'change') {
                this.analyzeLogFile(logFile);
            }
        });
        
        this.watchers.set(logFile, watcher);
        console.log(\`👀 Monitoring: \${logFile}\`);
    }

    analyzeLogFile(logFile) {
        try {
            const stats = fs.statSync(logFile);
            const content = fs.readFileSync(logFile, 'utf8');
            const lines = content.split('\\n').filter(line => line.trim());
            
            // Check for errors
            const errorCount = lines.filter(line => line.includes('"level":"error"')).length;
            const totalCount = lines.length;
            
            if (totalCount > 0) {
                const errorRate = errorCount / totalCount;
                if (errorRate > this.alerts.errorRate) {
                    console.log(\`🚨 High error rate in \${logFile}: \${(errorRate * 100).toFixed(2)}%\`);
                }
            }
            
            // Check file size
            if (stats.size > this.alerts.logSize) {
                console.log(\`⚠️  Large log file: \${logFile} (\${(stats.size / 1024 / 1024).toFixed(2)}MB)\`);
            }
            
        } catch (error) {
            console.log(\`❌ Error analyzing \${logFile}: \${error.message}\`);
        }
    }

    monitorDiskUsage() {
        setInterval(() => {
            try {
                const stats = fs.statSync('logs');
                // Simple disk usage check
                console.log(\`💾 Log directory size: \${(stats.size / 1024 / 1024).toFixed(2)}MB\`);
            } catch (error) {
                console.log(\`❌ Error checking disk usage: \${error.message}\`);
            }
        }, 60000); // Check every minute
    }

    setupAlerts() {
        console.log('🚨 Alerts configured:');
        console.log(\`   - Error rate threshold: \${this.alerts.errorRate * 100}%\`);
        console.log(\`   - Log size threshold: \${this.alerts.logSize / 1024 / 1024}MB\`);
        console.log(\`   - Disk usage threshold: \${this.alerts.diskUsage * 100}%\`);
    }
}

// Start monitoring
if (require.main === module) {
    const monitor = new LogMonitor();
    monitor.start();
}

module.exports = LogMonitor;
`;

        try {
            fs.writeFileSync('tools/log_monitor.js', monitoringScript);
            console.log('✅ Log monitor created: tools/log_monitor.js');
            this.results.created++;
        } catch (error) {
            console.log('❌ Failed to create log monitor:', error.message);
            this.results.failed++;
        }
    }

    displayResults() {
        console.log('\n📊 LOGGING SETUP RESULTS');
        console.log('='.repeat(50));
        console.log(`✅ Created: ${this.results.created}`);
        console.log(`❌ Failed: ${this.results.failed}`);
        console.log(`⚠️  Warnings: ${this.results.warnings}`);
        
        if (this.results.failed === 0) {
            console.log('\n🎉 LOGGING INFRASTRUCTURE COMPLETE!');
            console.log('✅ All log directories created');
            console.log('✅ All log files initialized');
            console.log('✅ Log configuration created');
            console.log('✅ Log rotation script created');
            console.log('✅ Log analysis tools created');
            console.log('✅ Log monitoring setup');
        } else {
            console.log('\n⚠️  SETUP COMPLETED WITH ISSUES');
            console.log('❌ Some components failed to create');
            console.log('🔧 Please check the errors above and retry');
        }
        
        console.log('\n📋 LOGGING FEATURES:');
        console.log('• Structured JSON logging');
        console.log('• Automatic log rotation');
        console.log('• Real-time log monitoring');
        console.log('• Log analysis tools');
        console.log('• Performance metrics');
        console.log('• Security auditing');
        
        console.log('\n📋 USAGE:');
        console.log('• Start log monitoring: node tools/log_monitor.js');
        console.log('• Analyze logs: node tools/log_analyzer.js');
        console.log('• Rotate logs: bash scripts/rotate_logs.sh');
    }
}

// Run setup
if (require.main === module) {
    const setup = new LoggingSetup();
    setup.setup().catch(console.error);
}

module.exports = LoggingSetup;