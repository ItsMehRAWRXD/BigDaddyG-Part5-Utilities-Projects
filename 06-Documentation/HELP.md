# Multi-AI Copilot Help

## Getting Started
1. Launch app with START.bat
2. Select AI provider from sidebar
3. Type message and press Ctrl+Enter to send

## Features

### Chat Management
- Create new chats with + New Chat button
- Close chats with x button
- Export chat history with Export button
- Clear current chat with Clear button

### AI Providers
- Amazon Q: AWS-focused assistance
- Kimi: Moonshot AI
- ChatGPT: OpenAI GPT-3.5/GPT-4
- Claude: Anthropic Claude 3
- Gemini: Google AI

### Code Compilation
- Paste code in input area
- Click Compile & Run
- Supports: Java, Python, C++, C, JavaScript

### Todos
- Add todos with provider selection
- Mark complete/incomplete
- Scrape todos from chat history
- Auto-continue mode for hands-free work

### Rules
- Create universal or provider-specific rules
- Rules sync to D:\.cursor\rules\dont.mdc
- Review banner before coding

### Source Files
- Load folder to browse files
- Click file to view and open
- Persistent clipboard
- Working file display

### Keyboard Shortcuts
- Ctrl+Enter: Send message
- Ctrl+K: Clear chat

### Settings
- Auto-Accept: Automatically accept code responses
- Auto-Continue: Work through todos automatically
- IDE Override: Copilots listen to IDE
- Terminal Mode: Agent/User control
- Rules Review: Show/hide banner

## Storage
All data saved in D:\ai-copilot-electron\chat-sessions\
- chat-{id}.json: Chat sessions
- todos.json: Tasks
- rules.json: Rules
- response-history.json: Code responses
- clipboard.txt: Clipboard
- config.json: Settings
