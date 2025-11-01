# AI Web Proxy

Universal Node.js proxy for web-only AI services (ChatGPT, Claude, Gemini, Kimi) without API keys.

## Quick Start

```bash
# Start proxy
D:\ai-web-proxy\start-proxy.bat

# Test proxy
node test-proxy.js
```

## Usage in IDE

```javascript
const { AIWebProxyClient } = require('./ai-web-proxy/ide-integration');
const ai = new AIWebProxyClient();

// Use any AI service
const result = await ai.chatgpt('Write a hello world function');
const result2 = await ai.claude('Explain async/await');
const result3 = await ai.gemini('Create a REST API');
const result4 = await ai.kimi('优化这段代码');
```

## Amazon Q Integration

The proxy auto-integrates with Amazon Q when loaded:

```javascript
// In your IDE console
window.amazonQAutoApproveInstance.addCommand('chatgpt', 'Help me debug this code');
```

## API Endpoints

- `POST /ask/chatgpt` - Ask ChatGPT
- `POST /ask/claude` - Ask Claude  
- `POST /ask/gemini` - Ask Gemini
- `POST /ask/kimi` - Ask Kimi
- `GET /status` - Check service status

## Features

- ✅ No API keys required
- ✅ Persistent browser sessions
- ✅ Rate limiting protection
- ✅ Auto-retry on failures
- ✅ IDE integration ready
- ✅ Works with Amazon Q agentic mode

## Configuration

Edit `.env` file:
- `PORT=3001` - Proxy port
- `HEADLESS=true` - Run browsers headless
- `TIMEOUT=60000` - Response timeout
- `RATE_LIMIT_MS=2000` - Delay between requests