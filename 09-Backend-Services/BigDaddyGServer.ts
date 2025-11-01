// BigDaddyG Server - Proxies requests to Ollama
import http from 'http';
import { spawn } from 'child_process';
import { join } from 'path';

const PORT = 11441;
const OLLAMA_URL = 'http://localhost:11434';

export class BigDaddyGServer {
    private server: http.Server | null = null;
    private isRunning = false;

    async start(): Promise<void> {
        if (this.isRunning) {
            console.log('BigDaddyG server already running on port', PORT);
            return;
        }

        console.log('Starting BigDaddyG server proxy on port', PORT);

        this.server = http.createServer(async (req, res) => {
            // Enable CORS
            res.setHeader('Access-Control-Allow-Origin', '*');
            res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
            res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

            if (req.method === 'OPTIONS') {
                res.writeHead(200);
                res.end();
                return;
            }

            // Proxy to Ollama
            if (req.url?.startsWith('/v1/')) {
                const ollamaPath = req.url.replace('/v1/', '/api/');
                const proxyUrl = `${OLLAMA_URL}${ollamaPath}`;

                console.log('Proxying request to Ollama:', proxyUrl);

                const proxyReq = http.request(proxyUrl, {
                    method: req.method,
                    headers: {
                        'Content-Type': 'application/json',
                    }
                }, (proxyRes) => {
                    res.writeHead(proxyRes.statusCode || 200, {
                        'Content-Type': 'application/json'
                    });
                    proxyRes.pipe(res);
                });

                proxyReq.on('error', (err) => {
                    console.error('Proxy error:', err);
                    res.writeHead(500, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: 'Proxy error: ' + err.message }));
                });

                if (req.method === 'POST') {
                    req.pipe(proxyReq);
                } else {
                    proxyReq.end();
                }
            } else {
                res.writeHead(404, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Not found' }));
            }
        });

        this.server.listen(PORT, () => {
            console.log(`✅ BigDaddyG server proxy running on http://localhost:${PORT}`);
            this.isRunning = true;
        });

        this.server.on('error', (err: any) => {
            if (err.code === 'EADDRINUSE') {
                console.log(`Port ${PORT} already in use, assuming server is already running`);
                this.isRunning = true;
            } else {
                console.error('Server error:', err);
            }
        });
    }

    async stop(): Promise<void> {
        if (this.server) {
            this.server.close(() => {
                console.log('BigDaddyG server stopped');
                this.isRunning = false;
            });
        }
    }

    get running(): boolean {
        return this.isRunning;
    }

    get url(): string {
        return `http://localhost:${PORT}`;
    }
}

// Auto-start server
let singleton: BigDaddyGServer | null = null;

export function startBigDaddyGServer(): BigDaddyGServer {
    if (!singleton) {
        singleton = new BigDaddyGServer();
        singleton.start().catch(console.error);
    }
    return singleton;
}
