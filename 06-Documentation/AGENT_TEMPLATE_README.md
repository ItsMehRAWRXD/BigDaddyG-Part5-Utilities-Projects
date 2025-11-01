Agent Template (Single-Stream, CPU-Only)

What this is
- Minimal local agent server with one-shot chat and a simple single-stream endpoint.
- Uses MultiAIRouter: will use online providers if keys exist, otherwise offline fallback.
- No Ollama required. CPU-only; no GPUs needed.

Run
```bash
node agent_template.js
```

Chat (no keys required, offline tier)
```bash
curl -X POST http://localhost:3030/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello"}'
```

Single-stream (one event)
```bash
curl -N "http://localhost:3030/stream?message=Hello"
```

Optional keys (enable online providers)
```bash
set CHATGPT_API_KEY=sk-...
set CLAUDE_API_KEY=...
set GEMINI_API_KEY=...
set KIMI_API_KEY=...
node agent_template.js
```

Headers
- X-Agent-Name: Auto Agent
- X-Model-Tier: offline|online


