# BigDaddyG Chat Extension for Cursor

A native Cursor extension that integrates BigDaddyG AI chat directly into your IDE.

## Features

- **Native Integration**: Chat panel directly in Cursor's sidebar
- **Local AI**: Uses your local BigDaddyG model via Ollama
- **Zero Cost**: Completely free - no API costs
- **Fast Responses**: 30K TPS with 512K token context
- **Code Formatting**: Syntax highlighting and code blocks
- **Chat History**: Maintains conversation context
- **VS Code Compatible**: Works with Cursor and VS Code

## Installation

1. **Build the extension:**

   ```bash
   cd D:\BigDaddyG-Cursor-Extension
   npm install
   npm run compile
   ```

2. **Install in Cursor:**
   - Open Cursor
   - Go to Extensions (Ctrl+Shift+X)
   - Click "Install from VSIX..."
   - Select the generated `.vsix` file

3. **Or run in development mode:**
   ```bash
   npm run compile
   # Then press F5 in Cursor to run the extension
   # If you see Ollama errors, restart Cursor completely
   ```

## Usage

1. **Open Chat Panel:**
   - Look for the BigDaddyG icon in the Activity Bar
   - Or use Command Palette (Ctrl+Shift+P) → "BigDaddyG: Open Chat"

2. **Start Chatting:**
   - Type your questions in the chat input
   - Press Enter to send
   - Shift+Enter for new lines

3. **Configuration:**
   - Go to Settings (Ctrl+,)
   - Search for "BigDaddyG"
   - Configure Ollama endpoint and model

## Configuration

- **Ollama Endpoint**: `http://localhost:11434` (default)
- **Model**: `bigdaddyg:latest` (default)
- **Temperature**: `0.7` (default)

## Requirements

- Cursor IDE or VS Code
- Ollama running locally
- BigDaddyG model installed (`ollama create bigdaddyg -f BigDaddyG-Modelfile`)

## Commands

- `BigDaddyG: Open Chat` - Open the chat panel
- `BigDaddyG: Clear Chat` - Clear chat history
- `BigDaddyG: Send Message` - Send a message (programmatic)

## Development

```bash
# Install dependencies
npm install

# Compile TypeScript
npm run compile

# Watch for changes
npm run watch

# Package extension
npx vsce package
```

## Troubleshooting

1. **Chat not working:**
   - Ensure Ollama is running: `ollama serve`
   - Check BigDaddyG model exists: `ollama list`
   - Verify endpoint in settings

2. **Extension not loading:**
   - Check Cursor Developer Console (Help → Toggle Developer Tools)
   - Ensure TypeScript compiled successfully

3. **Model not found:**
   - Create BigDaddyG model: `ollama create bigdaddyg -f D:\BigDaddyG-Modelfile`

## License

MIT License - Use responsibly and ethically.
