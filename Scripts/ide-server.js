// Backend Server for Real File & Terminal Access
const http = require('http');
const { exec } = require('child_process');
const fs = require('fs').promises;
const path = require('path');
const os = require('os');

const PORT = 9000;

// CORS headers for browser access
const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json'
};

const server = http.createServer(async (req, res) => {
    // Handle CORS preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(200, corsHeaders);
        res.end();
        return;
    }

    // Parse request body
    let body = '';
    req.on('data', chunk => body += chunk);
    
    await new Promise(resolve => req.on('end', resolve));
    
    try {
        const data = body ? JSON.parse(body) : {};

        // Route handlers
        if (req.url === '/api/terminal' && req.method === 'POST') {
            handleTerminal(data, res);
        } else if (req.url === '/api/files/list' && req.method === 'POST') {
            await handleListFiles(data, res);
        } else if (req.url === '/api/files/read' && req.method === 'POST') {
            await handleReadFile(data, res);
        } else if (req.url === '/api/files/write' && req.method === 'POST') {
            await handleWriteFile(data, res);
        } else if (req.url === '/api/files/search' && req.method === 'POST') {
            await handleSearchWorkspace(data, res);
        } else if (req.url === '/api/drives' && req.method === 'GET') {
            await handleListDrives(res);
        } else if (req.url === '/api/health' && req.method === 'GET') {
            res.writeHead(200, corsHeaders);
            res.end(JSON.stringify({ status: 'ok', message: 'IDE Server running' }));
        } else {
            res.writeHead(404, corsHeaders);
            res.end(JSON.stringify({ error: 'Not found' }));
        }
    } catch (error) {
        res.writeHead(500, corsHeaders);
        res.end(JSON.stringify({ error: error.message }));
    }
});

// Terminal command execution
function handleTerminal(data, res) {
    const { command, shell = 'powershell' } = data;
    
    console.log(`Executing: ${command}`);
    
    const shellCmd = shell === 'powershell' 
        ? `powershell -Command "${command.replace(/"/g, '\\"')}"` 
        : command;
    
    exec(shellCmd, { maxBuffer: 10 * 1024 * 1024 }, (error, stdout, stderr) => {
        res.writeHead(200, corsHeaders);
        res.end(JSON.stringify({
            success: !error,
            output: stdout,
            error: stderr || (error ? error.message : null),
            exitCode: error ? error.code : 0
        }));
    });
}

// List files in directory
async function handleListFiles(data, res) {
    try {
        const { directory, path: requestPath } = data; // Rename to avoid conflict with path module
        const dirPath = directory || requestPath || process.cwd(); // Accept both parameter names
        
        const items = await fs.readdir(dirPath, { withFileTypes: true });
        const fileList = await Promise.all(items.map(async (item) => {
            const fullPath = path.join(dirPath, item.name); // Now path module works!
            let stats;
            try {
                stats = await fs.stat(fullPath);
            } catch (e) {
                stats = { size: 0, mtime: new Date() };
            }
            
            return {
                name: item.name,
                type: item.isDirectory() ? 'directory' : 'file',
                size: stats.size,
                modified: stats.mtime,
                path: fullPath
            };
        }));
        
        const sorted = fileList.sort((a, b) => {
            if (a.type === b.type) return a.name.localeCompare(b.name);
            return a.type === 'directory' ? -1 : 1;
        });
        
        // Separate into directories and files (for frontend compatibility)
        const directories = sorted.filter(item => item.type === 'directory').map(item => item.name);
        const files = sorted.filter(item => item.type === 'file').map(item => item.name);
        
        res.writeHead(200, corsHeaders);
        res.end(JSON.stringify({
            success: true,
            currentPath: dirPath,
            parent: path.dirname(dirPath),
            directories: directories,
            files: files,
            items: sorted // Keep for compatibility
        }));
    } catch (error) {
        res.writeHead(200, corsHeaders);
        res.end(JSON.stringify({ success: false, error: error.message }));
    }
}

// Read file content
async function handleReadFile(data, res) {
    try {
        const { filePath, path: requestPath } = data; // Rename to avoid conflict
        const actualPath = filePath || requestPath; // Support both parameter names
        
        if (!actualPath) {
            throw new Error('No file path provided');
        }
        
        const content = await fs.readFile(actualPath, 'utf-8');
        
        res.writeHead(200, corsHeaders);
        res.end(JSON.stringify({
            success: true,
            content: content,
            path: actualPath
        }));
    } catch (error) {
        res.writeHead(200, corsHeaders);
        res.end(JSON.stringify({ success: false, error: error.message }));
    }
}

// Write file content
async function handleWriteFile(data, res) {
    try {
        const { filePath, path: requestPath, content } = data; // Rename to avoid conflict
        const actualPath = filePath || requestPath; // Support both parameter names
        
        if (!actualPath) {
            throw new Error('No file path provided (expected filePath or path parameter)');
        }
        
        await fs.writeFile(actualPath, content, 'utf-8');
        
        res.writeHead(200, corsHeaders);
        res.end(JSON.stringify({
            success: true,
            message: 'File saved',
            path: actualPath
        }));
    } catch (error) {
        res.writeHead(200, corsHeaders);
        res.end(JSON.stringify({ success: false, error: error.message }));
    }
}

// Search workspace for files/content
async function handleSearchWorkspace(data, res) {
    try {
        const { query, path: searchPath } = data;
        const basePath = searchPath || process.cwd();
        
        if (!query || query.trim() === '') {
            res.writeHead(200, corsHeaders);
            res.end(JSON.stringify({ success: false, error: 'No search query provided' }));
            return;
        }
        
        const results = [];
        const searchTerm = query.toLowerCase();
        
        // Recursive search function
        async function searchInDir(dirPath, depth = 0) {
            if (depth > 3) return; // Limit recursion depth
            
            try {
                const items = await fs.readdir(dirPath, { withFileTypes: true });
                
                for (const item of items) {
                    const fullPath = path.join(dirPath, item.name);
                    
                    // Skip node_modules, .git, etc.
                    if (item.name.startsWith('.') || item.name === 'node_modules') continue;
                    
                    if (item.isDirectory()) {
                        // Search directory name
                        if (item.name.toLowerCase().includes(searchTerm)) {
                            results.push({
                                type: 'directory',
                                name: item.name,
                                path: fullPath,
                                match: 'filename'
                            });
                        }
                        // Recurse into directory
                        await searchInDir(fullPath, depth + 1);
                    } else {
                        // Search file name
                        if (item.name.toLowerCase().includes(searchTerm)) {
                            results.push({
                                type: 'file',
                                name: item.name,
                                path: fullPath,
                                match: 'filename'
                            });
                        }
                        
                        // Search file content (for text files)
                        const ext = path.extname(item.name).toLowerCase();
                        const textExtensions = ['.js', '.ts', '.jsx', '.tsx', '.py', '.cpp', '.c', '.h', '.css', '.html', '.md', '.txt', '.json', '.xml'];
                        
                        if (textExtensions.includes(ext)) {
                            try {
                                const content = await fs.readFile(fullPath, 'utf-8');
                                if (content.toLowerCase().includes(searchTerm)) {
                                    // Find line numbers with matches
                                    const lines = content.split('\n');
                                    const matchingLines = [];
                                    lines.forEach((line, idx) => {
                                        if (line.toLowerCase().includes(searchTerm)) {
                                            matchingLines.push({
                                                line: idx + 1,
                                                content: line.trim()
                                            });
                                        }
                                    });
                                    
                                    results.push({
                                        type: 'file',
                                        name: item.name,
                                        path: fullPath,
                                        match: 'content',
                                        lines: matchingLines.slice(0, 5) // Limit to 5 matches per file
                                    });
                                }
                            } catch (e) {
                                // Skip files that can't be read
                            }
                        }
                    }
                    
                    // Limit total results
                    if (results.length >= 50) break;
                }
            } catch (e) {
                // Skip directories that can't be read
            }
        }
        
        await searchInDir(basePath);
        
        res.writeHead(200, corsHeaders);
        res.end(JSON.stringify({
            success: true,
            query: query,
            searchPath: basePath,
            results: results,
            totalFound: results.length
        }));
        
    } catch (error) {
        res.writeHead(200, corsHeaders);
        res.end(JSON.stringify({ success: false, error: error.message }));
    }
}

// List available drives (Windows)
async function handleListDrives(res) {
    try {
        if (os.platform() === 'win32') {
            exec('wmic logicaldisk get name', (error, stdout) => {
                if (error) {
                    res.writeHead(200, corsHeaders);
                    res.end(JSON.stringify({ success: false, error: error.message }));
                    return;
                }
                
                const drives = stdout.split('\n')
                    .map(line => line.trim())
                    .filter(line => line && line !== 'Name' && line.match(/^[A-Z]:/))
                    .map(drive => drive + '\\');
                
                res.writeHead(200, corsHeaders);
                res.end(JSON.stringify({ success: true, drives }));
            });
        } else {
            res.writeHead(200, corsHeaders);
            res.end(JSON.stringify({ success: true, drives: ['/'] }));
        }
    } catch (error) {
        res.writeHead(200, corsHeaders);
        res.end(JSON.stringify({ success: false, error: error.message }));
    }
}

server.listen(PORT, 'localhost', () => {
    console.log(`
╔════════════════════════════════════════════╗
║  🚀 IDE Backend Server Running            ║
╠════════════════════════════════════════════╣
║  📡 Server: http://localhost:${PORT}        ║
║  ✅ Terminal Access: Enabled               ║
║  ✅ File System: Enabled                   ║
║  ✅ PowerShell: Enabled                    ║
╚════════════════════════════════════════════╝

Ready to accept connections from IDE frontend!
`);
});

process.on('SIGINT', () => {
    console.log('\n\n👋 Shutting down IDE server...');
    process.exit(0);
});

