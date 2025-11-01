/**
 * Database Module for Multi-AI Development Platform
 * Provides database abstraction layer with support for PostgreSQL and SQLite
 */

const fs = require('fs');
const path = require('path');

class Database {
    constructor(options = {}) {
        this.databaseUrl = process.env.DATABASE_URL;
        this.localDbPath = process.env.LOCAL_DB_PATH || './data/app.db';
        this.connection = null;
        this.type = this.databaseUrl ? 'postgresql' : 'sqlite';
        
        // Expose initialization promise for consumers to await
        this.ready = this.initializeDatabase();
    }
    
    /**
     * Initialize database connection
     */
    async initializeDatabase() {
        try {
            if (this.type === 'postgresql') {
                await this.initializePostgreSQL();
            } else {
                await this.initializeSQLite();
            }
            await this.createTables();
        } catch (error) {
            console.error('Database initialization failed:', error);
            throw error;
        }
    }
    
    /**
     * Initialize PostgreSQL connection
     */
    async initializePostgreSQL() {
        try {
            const { Pool } = require('pg');
            this.connection = new Pool({
                connectionString: this.databaseUrl,
                ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
            });
            
            // Test connection
            await this.connection.query('SELECT NOW()');
            console.log('PostgreSQL connection established');
        } catch (error) {
            console.error('PostgreSQL connection failed:', error);
            throw error;
        }
    }
    
    /**
     * Initialize SQLite connection
     */
    async initializeSQLite() {
        try {
            const sqlite3 = require('sqlite3').verbose();
            
            // Ensure data directory exists
            const dataDir = path.dirname(this.localDbPath);
            if (!fs.existsSync(dataDir)) {
                fs.mkdirSync(dataDir, { recursive: true });
            }
            
            this.connection = new sqlite3.Database(this.localDbPath);
            console.log('SQLite connection established');
        } catch (error) {
            console.error('SQLite connection failed:', error);
            throw error;
        }
    }
    
    /**
     * Create database tables
     */
    async createTables() {
        const createUsersTable = `
            CREATE TABLE IF NOT EXISTS users (
                id VARCHAR(255) PRIMARY KEY,
                email VARCHAR(255) UNIQUE NOT NULL,
                plan VARCHAR(50) NOT NULL,
                stripe_customer_id VARCHAR(255),
                stripe_subscription_id VARCHAR(255),
                status VARCHAR(50) DEFAULT 'active',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;
        
        const createUserConfigsTable = `
            CREATE TABLE IF NOT EXISTS user_configs (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                user_id VARCHAR(255) NOT NULL,
                config_type VARCHAR(100) NOT NULL,
                config_data TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id)
            )
        `;
        
        const createApiKeysTable = `
            CREATE TABLE IF NOT EXISTS api_keys (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                provider VARCHAR(100) NOT NULL,
                encrypted_key TEXT NOT NULL,
                iv VARCHAR(255) NOT NULL,
                auth_tag VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;

        // Wrappers registry: supports Ollama and non-Ollama C++ wrappers
        const createWrappersTable = `
            CREATE TABLE IF NOT EXISTS wrappers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name VARCHAR(255) NOT NULL,
                kind VARCHAR(50) NOT NULL, -- 'ollama' | 'cpp' | 'other'
                description TEXT,
                command TEXT, -- executable or invocation command
                args TEXT, -- JSON array of default args
                env TEXT, -- JSON object of environment vars
                endpoint VARCHAR(512), -- for HTTP-based wrappers like Ollama
                model VARCHAR(255), -- default model if applicable
                enabled INTEGER DEFAULT 1,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;

        const createWrapperEventsTable = `
            CREATE TABLE IF NOT EXISTS wrapper_events (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                wrapper_id INTEGER NOT NULL,
                event_type VARCHAR(100) NOT NULL,
                details TEXT, -- JSON payload
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (wrapper_id) REFERENCES wrappers(id)
            )
        `;
        
        try {
            if (this.type === 'postgresql') {
                await this.connection.query(createUsersTable);
                await this.connection.query(createUserConfigsTable);
                await this.connection.query(createApiKeysTable);
                await this.connection.query(createWrappersTable);
                await this.connection.query(createWrapperEventsTable);
            } else {
                await this.query(createUsersTable);
                await this.query(createUserConfigsTable);
                await this.query(createApiKeysTable);
                await this.query(createWrappersTable);
                await this.query(createWrapperEventsTable);
            }
            console.log('Database tables created successfully');
        } catch (error) {
            console.error('Failed to create tables:', error);
            throw error;
        }
    }

    // Wrappers CRUD
    async listWrappers() {
        const sql = 'SELECT * FROM wrappers ORDER BY id DESC';
        return await this.query(sql, []);
    }

    async getWrapperById(id) {
        const sql = 'SELECT * FROM wrappers WHERE id = ?';
        const rows = await this.query(sql, [id]);
        return rows[0] || null;
    }

    async createWrapper(wrapper) {
        const sql = `
            INSERT INTO wrappers (name, kind, description, command, args, env, endpoint, model, enabled)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const params = [
            wrapper.name,
            wrapper.kind,
            wrapper.description || null,
            wrapper.command || null,
            wrapper.args ? JSON.stringify(wrapper.args) : null,
            wrapper.env ? JSON.stringify(wrapper.env) : null,
            wrapper.endpoint || null,
            wrapper.model || null,
            wrapper.enabled ? 1 : 0
        ];
        const result = await this.query(sql, params);
        // For SQLite the result is not returning lastID via this abstraction; fetch last row
        const rows = await this.query('SELECT * FROM wrappers ORDER BY id DESC LIMIT 1');
        return rows[0] || null;
    }

    async updateWrapper(id, update) {
        const fields = [];
        const values = [];
        const map = {
            name: 'name', kind: 'kind', description: 'description', command: 'command',
            args: 'args', env: 'env', endpoint: 'endpoint', model: 'model', enabled: 'enabled'
        };
        for (const k of Object.keys(update)) {
            if (!(k in map)) continue;
            if (k === 'args' || k === 'env') {
                fields.push(`${map[k]} = ?`);
                values.push(update[k] ? JSON.stringify(update[k]) : null);
            } else if (k === 'enabled') {
                fields.push('enabled = ?');
                values.push(update[k] ? 1 : 0);
            } else {
                fields.push(`${map[k]} = ?`);
                values.push(update[k]);
            }
        }
        if (fields.length === 0) return await this.getWrapperById(id);
        const sql = `UPDATE wrappers SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
        values.push(id);
        await this.query(sql, values);
        return await this.getWrapperById(id);
    }

    async deleteWrapper(id) {
        await this.query('DELETE FROM wrapper_events WHERE wrapper_id = ?', [id]);
        await this.query('DELETE FROM wrappers WHERE id = ?', [id]);
        return true;
    }

    async recordWrapperEvent(wrapperId, eventType, details = null) {
        const sql = `
            INSERT INTO wrapper_events (wrapper_id, event_type, details)
            VALUES (?, ?, ?)
        `;
        await this.query(sql, [wrapperId, eventType, details ? JSON.stringify(details) : null]);
        return true;
    }
    
    /**
     * Execute query
     */
    async query(sql, params = []) {
        return new Promise((resolve, reject) => {
            if (this.type === 'postgresql') {
                this.connection.query(sql, params, (err, result) => {
                    if (err) reject(err);
                    else resolve(result);
                });
            } else {
                this.connection.all(sql, params, (err, rows) => {
                    if (err) reject(err);
                    else resolve(rows);
                });
            }
        });
    }
    
    /**
     * Create user
     */
    async createUser(userData) {
        const { id, email, plan, stripeCustomerId, subscriptionId, status = 'active' } = userData;
        
        const sql = `
            INSERT INTO users (id, email, plan, stripe_customer_id, stripe_subscription_id, status)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        
        const params = [id, email, plan, stripeCustomerId, subscriptionId, status];
        
        try {
            await this.query(sql, params);
            return await this.getUserById(id);
        } catch (error) {
            console.error('Failed to create user:', error);
            throw error;
        }
    }
    
    /**
     * Get user by ID
     */
    async getUserById(id) {
        const sql = 'SELECT * FROM users WHERE id = ?';
        const result = await this.query(sql, [id]);
        return result[0] || null;
    }
    
    /**
     * Get user by email
     */
    async getUserByEmail(email) {
        const sql = 'SELECT * FROM users WHERE email = ?';
        const result = await this.query(sql, [email]);
        return result[0] || null;
    }
    
    /**
     * Update user
     */
    async updateUser(id, updateData) {
        const fields = Object.keys(updateData).map(key => `${key} = ?`).join(', ');
        const values = Object.values(updateData);
        values.push(id);
        
        const sql = `UPDATE users SET ${fields}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`;
        
        try {
            await this.query(sql, values);
            return await this.getUserById(id);
        } catch (error) {
            console.error('Failed to update user:', error);
            throw error;
        }
    }
    
    /**
     * Save user configuration
     */
    async saveUserConfig(userId, configType, configData) {
        const sql = `
            INSERT OR REPLACE INTO user_configs (user_id, config_type, config_data)
            VALUES (?, ?, ?)
        `;
        
        try {
            await this.query(sql, [userId, configType, JSON.stringify(configData)]);
            return true;
        } catch (error) {
            console.error('Failed to save user config:', error);
            throw error;
        }
    }
    
    /**
     * Get user configuration
     */
    async getUserConfig(userId, configType) {
        const sql = 'SELECT config_data FROM user_configs WHERE user_id = ? AND config_type = ?';
        const result = await this.query(sql, [userId, configType]);
        
        if (result[0]) {
            try {
                return JSON.parse(result[0].config_data);
            } catch (error) {
                console.error('Failed to parse config data:', error);
                return null;
            }
        }
        return null;
    }
    
    /**
     * Close database connection
     */
    async close() {
        if (this.connection) {
            if (this.type === 'postgresql') {
                await this.connection.end();
            } else {
                this.connection.close();
            }
            console.log('Database connection closed');
        }
    }
}

module.exports = Database;
