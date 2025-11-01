# GenesisOS - Browser-Native Operating System

A revolutionary browser-native operating system built with modern web technologies.

## 🌟 Features

- **Modular Architecture**: Each component is a separate module
- **WebGPU Acceleration**: Hardware-accelerated rendering
- **WebAssembly Support**: Native performance for compute tasks
- **AI Integration**: Built-in AI capabilities
- **PWA Support**: Install as a native app
- **Real-time Collaboration**: Multi-user support
- **Persistent Storage**: IndexedDB-based file system

## 🚀 Quick Start

### Option 1: Run with Node.js
```bash
# Install dependencies (if any)
npm install

# Start the development server
npm start
# or
node server.js
```

### Option 2: Run with Python
```bash
# Python 3
python -m http.server 3000

# Python 2
python -m SimpleHTTPServer 3000
```

### Option 3: Run with any HTTP server
Just serve the files from this directory on any HTTP server.

## 🖥️ Architecture

### Core Components

- **Kernel** (`kernel/genesis.js`): Main OS kernel
- **Compositor** (`modules/compositor.js`): WebGPU rendering engine
- **VFS** (`modules/vfs.js`): Virtual file system
- **Scheduler** (`modules/scheduler.js`): Process management
- **Desktop** (`modules/desktop.js`): Desktop environment
- **AI** (`modules/ai.js`): AI inference engine

### Modules

- `ai.js` - AI inference capabilities
- `chat.js` - AI chat interface
- `compositor.js` - WebGPU rendering
- `desktop.js` - Desktop environment
- `editor.js` - Code editor
- `filemanager.js` - File management
- `scheduler.js` - Process scheduling
- `settings.js` - System settings
- `terminal.js` - Command line interface
- `vfs.js` - Virtual file system

### Drivers

- `drivers/vfs.js` - File system driver
- `drivers/gpu.js` - WebGPU driver
- `drivers/network.js` - Network driver
- `drivers/ai.js` - AI model driver

## 🎮 Usage

1. Open your browser and navigate to `http://localhost:3000`
2. GenesisOS will boot automatically
3. Use the desktop environment to interact with the system
4. Open applications from the desktop or terminal

## 🔧 Development

### Adding New Modules

1. Create a new module in `modules/`
2. Export a default class with `initialize(context)` method
3. Register the module in `kernel/genesis.js`

### Adding New Drivers

1. Create a new driver in `drivers/`
2. Export a class with required methods
3. Register the driver in `kernel/index.js`

## 🌐 Browser Support

- **Chrome/Edge**: Full support (WebGPU, WebAssembly)
- **Firefox**: Limited support (WebAssembly only)
- **Safari**: Limited support (WebAssembly only)

## 📱 PWA Installation

GenesisOS can be installed as a Progressive Web App:

1. Open in a supported browser
2. Look for the "Install" button in the address bar
3. Click to install as a native app

## 🐛 Troubleshooting

### Common Issues

1. **WebGPU not available**: Use Chrome/Edge for full functionality
2. **Module loading errors**: Check browser console for errors
3. **Performance issues**: Ensure hardware acceleration is enabled

### Debug Mode

Open browser developer tools to see detailed logs and debug information.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- WebGPU Working Group
- WebAssembly Community
- All contributors and testers

---

**GenesisOS** - The future of browser-native computing! 🚀