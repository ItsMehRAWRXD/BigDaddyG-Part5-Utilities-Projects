// BigDaddyG-Engine API Server
// Provides HTTP endpoints for CLI orchestration triggers

import { createServer, IncomingMessage, ServerResponse } from 'http';
import { URL } from 'url';
import { bigElderOrchestrate } from './orchestrate';
import { configManager } from './BigDaddyGEngine.config';

interface OrchestrationRequest {
  prompt: string;
  agents: string[];
  timestamp: number;
}

interface OrchestrationResponse {
  taskId: string;
  status: string;
  message: string;
}

class BigDaddyGAPIServer {
  private server: any;
  private port: number;
  private host: string;

  constructor(port: number = 3001, host: string = 'localhost') {
    this.port = port;
    this.host = host;
  }

  public start(): void {
    this.server = createServer(this.handleRequest.bind(this));
    
    this.server.listen(this.port, this.host, () => {
      console.log(`🚀 BigDaddyG API Server running on http://${this.host}:${this.port}`);
      console.log('📡 Orchestration endpoints ready');
      console.log('🎭 Agent communication active');
    });

    this.server.on('error', (error: any) => {
      if (error.code === 'EADDRINUSE') {
        console.log(`⚠️  Port ${this.port} is in use, trying ${this.port + 1}`);
        this.port++;
        this.start();
      } else {
        console.error('❌ API Server error:', error);
      }
    });
  }

  public stop(): void {
    if (this.server) {
      this.server.close();
      console.log('🛑 BigDaddyG API Server stopped');
    }
  }

  private async handleRequest(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const url = new URL(req.url || '', `http://${req.headers.host}`);
    const path = url.pathname;
    const method = req.method;

    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (method === 'OPTIONS') {
      res.writeHead(200);
      res.end();
      return;
    }

    try {
      if (path === '/api/orchestrate' && method === 'POST') {
        await this.handleOrchestration(req, res);
      } else if (path === '/api/config' && method === 'GET') {
        await this.handleConfig(req, res);
      } else if (path === '/api/status' && method === 'GET') {
        await this.handleStatus(req, res);
      } else if (path === '/api/agents' && method === 'GET') {
        await this.handleAgents(req, res);
      } else {
        this.handleNotFound(res);
      }
    } catch (error) {
      this.handleError(res, error);
    }
  }

  private async handleOrchestration(req: IncomingMessage, res: ServerResponse): Promise<void> {
    let body = '';
    
    req.on('data', (chunk) => {
      body += chunk.toString();
    });

    req.on('end', async () => {
      try {
        const request: OrchestrationRequest = JSON.parse(body);
        const taskId = `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        
        console.log(`🎭 Orchestration request received: ${request.prompt}`);
        console.log(`🤖 Agents: ${request.agents.join(', ')}`);
        
        // Simulate orchestration (in a real implementation, this would trigger the actual orchestration)
        const response: OrchestrationResponse = {
          taskId,
          status: 'initiated',
          message: 'Orchestration task initiated successfully'
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(response));

        // In a real implementation, you would start the orchestration here
        // and potentially stream updates back to the client
        console.log(`✅ Orchestration task ${taskId} initiated`);
        
      } catch (error) {
        console.error('❌ Orchestration request error:', error);
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid request body' }));
      }
    });
  }

  private async handleConfig(req: IncomingMessage, res: ServerResponse): Promise<void> {
    try {
      const config = configManager.getConfig();
      const validation = configManager.validateConfig();
      
      const response = {
        config,
        validation,
        timestamp: Date.now()
      };

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(response));
    } catch (error) {
      console.error('❌ Config request error:', error);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Failed to get configuration' }));
    }
  }

  private async handleStatus(req: IncomingMessage, res: ServerResponse): Promise<void> {
    try {
      const status = {
        server: 'running',
        timestamp: Date.now(),
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        config: {
          agents: configManager.getConfig().agents.enabled.length,
          maxConcurrent: configManager.getConfig().agents.maxConcurrent,
          defaultModel: configManager.getConfig().models.defaultModel
        }
      };

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(status));
    } catch (error) {
      console.error('❌ Status request error:', error);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Failed to get status' }));
    }
  }

  private async handleAgents(req: IncomingMessage, res: ServerResponse): Promise<void> {
    try {
      const config = configManager.getConfig();
      const agents = {
        enabled: config.agents.enabled,
        disabled: config.agents.disabled,
        maxConcurrent: config.agents.maxConcurrent,
        fallbackEnabled: config.agents.fallbackEnabled
      };

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(agents));
    } catch (error) {
      console.error('❌ Agents request error:', error);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Failed to get agents' }));
    }
  }

  private handleNotFound(res: ServerResponse): void {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Endpoint not found' }));
  }

  private handleError(res: ServerResponse, error: any): void {
    console.error('❌ API Server error:', error);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Internal server error' }));
  }
}

// Export for use in CLI
export { BigDaddyGAPIServer };

// Start server if this file is run directly
if (require.main === module) {
  const server = new BigDaddyGAPIServer();
  server.start();
  
  // Graceful shutdown
  process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down BigDaddyG API Server...');
    server.stop();
    process.exit(0);
  });
}
