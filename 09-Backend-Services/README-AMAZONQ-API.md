# Amazon Q API Wrapper

Standalone API service for local AI (Amazon Q alternative).

## Quick Start

```bash
# Start the API service
START_AMAZONQ_API.bat

# Or manually
node amazonq-api-wrapper.js
```

## API Endpoints

### POST /api/chat
Send a message to the AI.

**Request:**
```json
{
  "message": "How do I create a loop in JavaScript?",
  "history": [
    {"role": "user", "content": "previous message"},
    {"role": "assistant", "content": "previous response"}
  ]
}
```

**Response:**
```json
{
  "response": "Loops: for (let i = 0; i < n; i++) or while (condition)...",
  "timestamp": "2025-10-03T07:30:00.000Z",
  "model": "local-ai-v1"
}
```

### GET /health
Check if service is running.

### GET /stats
Get AI statistics.

## Use in Your Apps

```javascript
// JavaScript/Node.js
const response = await fetch('http://localhost:3002/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: 'Hello!' })
});
const data = await response.json();
console.log(data.response);
```

```python
# Python
import requests
response = requests.post('http://localhost:3002/api/chat', 
    json={'message': 'Hello!'})
print(response.json()['response'])
```

```bash
# cURL
curl -X POST http://localhost:3002/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello!"}'
```

## Features

- RESTful API
- CORS enabled
- Conversation history support
- Learning from interactions
- No API keys required
- Runs locally

## Port

Default: `3002`

Change in `amazonq-api-wrapper.js` if needed.
