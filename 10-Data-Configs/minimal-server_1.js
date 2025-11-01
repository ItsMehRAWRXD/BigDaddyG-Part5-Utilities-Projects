const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000;

const server = http.createServer((req, res) => {
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    if (req.url === '/' || req.url === '/index.html') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
<!DOCTYPE html>
<html>
<head>
    <title>Minimal Dev Server</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; background: #f5f5f5; }
        .container { max-width: 800px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; }
        .status { padding: 10px; margin: 10px 0; border-radius: 4px; }
        .success { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
        .info { background: #d1ecf1; color: #0c5460; border: 1px solid #bee5eb; }
        button { padding: 10px 20px; margin: 5px; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; }
        button:hover { background: #0056b3; }
        pre { background: #f8f9fa; padding: 15px; border-radius: 4px; overflow-x: auto; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 Minimal Dev Server Running</h1>
        <div class="status success">✅ Server is running on port ${port}</div>
        <div class="status info">📁 Working directory: D:\\</div>
        
        <h2>Available Actions:</h2>
        <button onclick="testAPI()">Test API</button>
        <button onclick="listFiles()">List Files</button>
        <button onclick="getSystemInfo()">System Info</button>
        
        <h3>Output:</h3>
        <pre id="output">Ready...</pre>
    </div>
    
    <script>
        function log(message) {
            document.getElementById('output').textContent = message;
        }
        
        async function testAPI() {
            try {
                const response = await fetch('/api/test');
                const data = await response.json();
                log(JSON.stringify(data, null, 2));
            } catch (error) {
                log('Error: ' + error.message);
            }
        }
        
        async function listFiles() {
            try {
                const response = await fetch('/api/files');
                const data = await response.json();
                log(JSON.stringify(data, null, 2));
            } catch (error) {
                log('Error: ' + error.message);
            }
        }
        
        async function getSystemInfo() {
            try {
                const response = await fetch('/api/system');
                const data = await response.json();
                log(JSON.stringify(data, null, 2));
            } catch (error) {
                log('Error: ' + error.message);
            }
        }
    </script>
</body>
</html>
        `);
    } else if (req.url === '/api/test') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            status: 'success',
            message: 'API is working!',
            timestamp: new Date().toISOString(),
            server: 'Minimal Node.js Server'
        }));
    } else if (req.url === '/api/files') {
        try {
            const files = fs.readdirSync('d:\\').slice(0, 10); // First 10 items only
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                status: 'success',
                files: files,
                count: files.length,
                directory: 'D:\\'
            }));
        } catch (error) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ status: 'error', message: error.message }));
        }
    } else if (req.url === '/api/system') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            status: 'success',
            system: {
                platform: process.platform,
                arch: process.arch,
                nodeVersion: process.version,
                uptime: process.uptime(),
                memory: process.memoryUsage(),
                cwd: process.cwd()
            }
        }));
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

server.listen(port, () => {
    console.log('='.repeat(50));
    console.log('🚀 MINIMAL DEV SERVER STARTED');
    console.log('='.repeat(50));
    console.log(`✅ Server running on: http://localhost:${port}`);
    console.log(`📁 Working directory: ${process.cwd()}`);
    console.log(`🔧 Node.js version: ${process.version}`);
    console.log(`💻 Platform: ${process.platform} ${process.arch}`);
    console.log('='.repeat(50));
    console.log('Open http://localhost:3000 in your browser');
});