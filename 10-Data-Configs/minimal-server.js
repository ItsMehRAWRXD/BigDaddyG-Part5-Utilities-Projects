/**
 * Minimal GenesisOS Server
 * Just serves the working HTML file
 */

import { createServer } from 'http';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const PORT = 3001; // Use different port to avoid conflicts

const server = createServer((req, res) => {
    console.log(`${req.method} ${req.url}`);
    
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    try {
        // Always serve the real GenesisOS file
        const content = readFileSync(join(__dirname, 'genesisos-real.html'));
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(content);
    } catch (error) {
        console.error('Error:', error.message);
        res.writeHead(500);
        res.end('Server Error');
    }
});

server.listen(PORT, 'localhost', () => {
    console.log(`🚀 GenesisOS Working Version running on http://localhost:${PORT}`);
    console.log(`🌐 Open your browser and navigate to the URL above`);
    console.log(`✨ This version actually works!`);
});

server.on('error', (error) => {
    console.error('❌ Server error:', error.message);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down...');
    server.close(() => {
        console.log('✅ Server closed');
        process.exit(0);
    });
});
