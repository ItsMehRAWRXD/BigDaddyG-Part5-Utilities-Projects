# Auto Agent (Full Agentic Features)

A lightweight, CPU-only agent with RAG, tool use, drain mode, and mirroring capabilities.

## Quick Start

```bash
node agent_template.js
```

## Features

### 🧠 RAG (Retrieval + Memory)
- Integrates OfflineKnowledgeDB and AILearningSystemRecall
- Semantic search through offline knowledge base
- Intelligent recall when online models timeout
- Conversation history learning

### 🔧 Tool Use
- POST `/tools/invoke` endpoint for wrapper execution
- Safe code execution, grep, shell commands via wrapper_registry
- Tool results marked with `tier: "tool"`

### 📊 Drain Mode
- Set `DRAIN_MODE=true` to serve from cache only
- Stops new database writes
- Returns cached responses for zero-disruption maintenance

### 🪞 Mirror URL
- Silent traffic mirroring to external endpoints
- Configurable percentage (0-100%)
- Fire-and-forget async copying

## Endpoints

- `POST /chat` - Simple chat with RAG
- `GET /stream` - Server-sent events streaming
- `POST /tools/invoke` - Execute tools via wrappers
- `GET /health` - Basic health check
- `GET /status` - Detailed status with feature flags
- `POST /v1/chat/completions` - OpenAI-compatible API

## Configuration

### Environment Variables

```bash
# Basic
AGENT_PORT=3030

# Online providers (optional)
CHATGPT_API_KEY=sk-...
CLAUDE_API_KEY=...
GEMINI_API_KEY=...
KIMI_API_KEY=...

# Agentic features
DRAIN_MODE=true|false          # Default: false
MIRROR_URL=http://...          # Optional mirror endpoint
MIRROR_PERCENT=0-100           # Default: 0 (disabled)
```

### Example Usage

```bash
# Basic offline mode
node agent_template.js

# With online providers
set CHATGPT_API_KEY=sk-...
set CLAUDE_API_KEY=...
node agent_template.js

# Drain mode (cache only)
set DRAIN_MODE=true
node agent_template.js

# With mirroring (10% traffic to backup)
set MIRROR_URL=https://backup.example.com/api/chat
set MIRROR_PERCENT=10
node agent_template.js
```

## Tool Invocation

```bash
curl -X POST http://localhost:3030/tools/invoke \
  -H "Content-Type: application/json" \
  -d '{
    "wrapperId": "code-runner",
    "prompt": "console.log(\"Hello World\")",
    "args": {"timeout": 5000}
  }'
```

## Cursor Integration

Point Cursor to your local agent:
- Provider: OpenAI
- Base URL: `http://localhost:3030`
- API Key: `local-key` (any string)

## Status Monitoring

```bash
# Basic health
curl http://localhost:3030/health

# Detailed status
curl http://localhost:3030/status
```

Response includes:
- Drain mode status
- Mirror configuration
- Tool availability
- RAG status
- Timestamp


