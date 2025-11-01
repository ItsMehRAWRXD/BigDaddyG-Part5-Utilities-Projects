// Ultra IDE - Revolutionary Development Environment
const IDE = {
    files: new Map(),
    currentFile: null,
    tabs: [],
    fileHandle: null,
    platforms: {},
    
    init() {
        this.setupEditor();
        this.setupKeyboardShortcuts();
        this.setupFileSystem();
        this.setupAI();
        this.setupPlatforms();
        this.loadCredentials();
        this.loadSampleProject();
    },

    setupEditor() {
        const codeInput = document.getElementById('code-input');
        const lineNums = document.getElementById('line-nums');
        
        codeInput.addEventListener('input', () => {
            this.updateLineNumbers();
            this.updateStatus();
            this.triggerAISuggestion();
        });
        
        codeInput.addEventListener('scroll', () => {
            lineNums.scrollTop = codeInput.scrollTop;
        });
        
        codeInput.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = codeInput.selectionStart;
                const end = codeInput.selectionEnd;
                codeInput.value = codeInput.value.substring(0, start) + '    ' + codeInput.value.substring(end);
                codeInput.selectionStart = codeInput.selectionEnd = start + 4;
            }
        });
    },

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 's':
                        e.preventDefault();
                        this.saveFile();
                        break;
                    case 'o':
                        e.preventDefault();
                        this.openFile();
                        break;
                    case 'n':
                        e.preventDefault();
                        this.newFile();
                        break;
                    case 'p':
                        if (e.shiftKey) {
                            e.preventDefault();
                            this.toggleCommandPalette();
                        }
                        break;
                }
            }
        });
    },

    setupFileSystem() {
        if ('showOpenFilePicker' in window) {
            console.log('File System Access API available');
        }
    },

    setupAI() {
        const aiInput = document.getElementById('ai-input');
        aiInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                this.sendAIMessage(aiInput.value);
                aiInput.value = '';
            }
        });
    },

    setupPlatforms() {
        this.manager = window.integrationManager;
    },

    async loadCredentials() {
        const awsKey = localStorage.getItem('aws-access-key');
        const awsSecret = localStorage.getItem('aws-secret-key');
        const githubToken = localStorage.getItem('github-token');
        const githubOwner = localStorage.getItem('github-owner');
        const doToken = localStorage.getItem('do-token');

        if (awsKey && awsSecret) {
            try {
                await this.manager.configureAWS(awsKey, awsSecret);
                await this.manager.configureAI(awsKey, awsSecret);
                this.addTerminalLine('AWS configured');
            } catch (e) {
                this.addTerminalLine('AWS config failed: ' + e.message, 'error');
            }
        }

        if (githubToken && githubOwner) {
            try {
                await this.manager.configureGitHub(githubToken, githubOwner);
                this.addTerminalLine('GitHub configured');
            } catch (e) {
                this.addTerminalLine('GitHub config failed: ' + e.message, 'error');
            }
        }

        if (doToken) {
            try {
                await this.manager.configureDigitalOcean(doToken);
                this.addTerminalLine('Digital Ocean configured');
            } catch (e) {
                this.addTerminalLine('DO config failed: ' + e.message, 'error');
            }
        }
    },

    updateLineNumbers() {
        const codeInput = document.getElementById('code-input');
        const lineNums = document.getElementById('line-nums');
        const lines = codeInput.value.split('\n').length;
        lineNums.innerHTML = Array.from({length: lines}, (_, i) => i + 1).join('\n');
    },

    updateStatus() {
        const codeInput = document.getElementById('code-input');
        const pos = this.getCursorPosition(codeInput);
        document.getElementById('status-pos').textContent = `Ln ${pos.line}, Col ${pos.col}`;
        
        if (this.currentFile) {
            document.getElementById('status-file').textContent = this.currentFile;
            document.getElementById('status-lang').textContent = this.detectLanguage(this.currentFile);
        }
    },

    getCursorPosition(textarea) {
        const text = textarea.value.substring(0, textarea.selectionStart);
        const lines = text.split('\n');
        return { line: lines.length, col: lines[lines.length - 1].length + 1 };
    },

    detectLanguage(filename) {
        const ext = filename.split('.').pop();
        const langMap = {
            js: 'JavaScript', ts: 'TypeScript', py: 'Python', java: 'Java',
            html: 'HTML', css: 'CSS', json: 'JSON', md: 'Markdown'
        };
        return langMap[ext] || 'Plain Text';
    },

    async newFile() {
        const filename = prompt('Enter filename:');
        if (!filename) return;
        
        this.files.set(filename, '');
        this.currentFile = filename;
        this.addTab(filename);
        document.getElementById('code-input').value = '';
        this.updateLineNumbers();
        this.updateStatus();
    },

    async openFile() {
        try {
            const [fileHandle] = await window.showOpenFilePicker();
            const file = await fileHandle.getFile();
            const content = await file.text();
            
            this.fileHandle = fileHandle;
            this.currentFile = file.name;
            this.files.set(file.name, content);
            this.addTab(file.name);
            document.getElementById('code-input').value = content;
            this.updateLineNumbers();
            this.updateStatus();
        } catch (err) {
            console.log('File open cancelled');
        }
    },

    async saveFile() {
        const content = document.getElementById('code-input').value;
        
        if (this.fileHandle) {
            const writable = await this.fileHandle.createWritable();
            await writable.write(content);
            await writable.close();
            this.addTerminalLine(`Saved: ${this.currentFile}`);
        } else {
            try {
                const handle = await window.showSaveFilePicker({
                    suggestedName: this.currentFile || 'untitled.txt'
                });
                const writable = await handle.createWritable();
                await writable.write(content);
                await writable.close();
                this.fileHandle = handle;
                this.currentFile = handle.name;
                this.addTerminalLine(`Saved: ${this.currentFile}`);
            } catch (err) {
                console.log('Save cancelled');
            }
        }
        
        if (this.currentFile) {
            this.files.set(this.currentFile, content);
        }
    },

    addTab(filename) {
        if (this.tabs.includes(filename)) {
            this.switchTab(filename);
            return;
        }
        
        this.tabs.push(filename);
        const tabsContainer = document.getElementById('tabs');
        const tab = document.createElement('button');
        tab.className = 'tab active';
        tab.textContent = filename;
        tab.onclick = () => this.switchTab(filename);
        
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tabsContainer.appendChild(tab);
    },

    switchTab(filename) {
        this.currentFile = filename;
        const content = this.files.get(filename) || '';
        document.getElementById('code-input').value = content;
        this.updateLineNumbers();
        this.updateStatus();
        
        document.querySelectorAll('.tab').forEach(tab => {
            tab.classList.toggle('active', tab.textContent === filename);
        });
    },

    runCode() {
        const code = document.getElementById('code-input').value;
        this.addTerminalLine(`Running ${this.currentFile}...`);
        
        try {
            const result = eval(code);
            this.addTerminalLine(`Output: ${result}`);
        } catch (err) {
            this.addTerminalLine(`Error: ${err.message}`, 'error');
        }
    },

    addTerminalLine(text, type = 'normal') {
        const terminal = document.getElementById('terminal');
        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = `<span class="terminal-prompt">$</span> ${text}`;
        if (type === 'error') line.style.color = '#ff0000';
        terminal.appendChild(line);
        terminal.scrollTop = terminal.scrollHeight;
    },

    async sendAIMessage(message) {
        const messagesDiv = document.getElementById('ai-messages');
        
        const userMsg = document.createElement('div');
        userMsg.style.cssText = 'padding: 8px; background: #094771; border-radius: 4px; margin-bottom: 8px;';
        userMsg.textContent = `You: ${message}`;
        messagesDiv.appendChild(userMsg);
        
        try {
            const context = {
                currentFile: document.getElementById('code-input').value,
                language: this.detectLanguage(this.currentFile || 'file.js'),
                files: Array.from(this.files.entries()).map(([path, content]) => ({ path, content })),
                repo: localStorage.getItem('github-repo') || 'main-repo'
            };
            
            const result = await this.manager.processCommand(message, context);
            
            const aiMsg = document.createElement('div');
            aiMsg.style.cssText = 'padding: 8px; background: #2d2d30; border-radius: 4px; margin-bottom: 8px;';
            aiMsg.textContent = `AI: ${result.response || JSON.stringify(result, null, 2)}`;
            messagesDiv.appendChild(aiMsg);
            
            if (result.url) {
                const linkMsg = document.createElement('div');
                linkMsg.style.cssText = 'padding: 8px; background: #2d2d30; border-radius: 4px; margin-bottom: 8px;';
                linkMsg.innerHTML = `<a href="${result.url}" target="_blank" style="color: #007acc;">${result.url}</a>`;
                messagesDiv.appendChild(linkMsg);
            }
        } catch (error) {
            const errorMsg = document.createElement('div');
            errorMsg.style.cssText = 'padding: 8px; background: #3e1e1e; border-radius: 4px; margin-bottom: 8px; border-left: 3px solid #ff0000;';
            errorMsg.textContent = `Error: ${error.message}`;
            messagesDiv.appendChild(errorMsg);
        }
        
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    },



    showPlatformSettings() {
        const modal = document.createElement('div');
        modal.style.cssText = 'position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: 10000;';
        modal.innerHTML = `
            <div style="background: #252526; padding: 20px; border-radius: 8px; width: 500px; max-height: 80vh; overflow-y: auto;">
                <h3 style="margin-bottom: 20px;">Configure Integrations</h3>
                
                <div style="margin-bottom: 20px;">
                    <h4>AWS Credentials</h4>
                    <input type="password" id="aws-key-input" placeholder="Access Key ID" style="width: 100%; padding: 8px; background: #3e3e42; border: 1px solid #555; color: #d4d4d4; border-radius: 4px; margin: 8px 0;">
                    <input type="password" id="aws-secret-input" placeholder="Secret Access Key" style="width: 100%; padding: 8px; background: #3e3e42; border: 1px solid #555; color: #d4d4d4; border-radius: 4px; margin: 8px 0;">
                    <button onclick="IDE.savePlatformToken('aws')" style="padding: 8px 16px; background: #ff9900; border: none; color: white; border-radius: 4px; cursor: pointer;">Connect AWS</button>
                </div>
                
                <div style="margin-bottom: 20px;">
                    <h4>GitHub</h4>
                    <input type="password" id="github-token-input" placeholder="ghp_xxxxxxxxxxxx" style="width: 100%; padding: 8px; background: #3e3e42; border: 1px solid #555; color: #d4d4d4; border-radius: 4px; margin: 8px 0;">
                    <input type="text" id="github-owner-input" placeholder="username" style="width: 100%; padding: 8px; background: #3e3e42; border: 1px solid #555; color: #d4d4d4; border-radius: 4px; margin: 8px 0;">
                    <input type="text" id="github-repo-input" placeholder="repo-name" style="width: 100%; padding: 8px; background: #3e3e42; border: 1px solid #555; color: #d4d4d4; border-radius: 4px; margin: 8px 0;">
                    <button onclick="IDE.savePlatformToken('github')" style="padding: 8px 16px; background: #007acc; border: none; color: white; border-radius: 4px; cursor: pointer;">Connect GitHub</button>
                </div>
                
                <div style="margin-bottom: 20px;">
                    <h4>Digital Ocean</h4>
                    <input type="password" id="do-token-input" placeholder="dop_v1_xxxxxxxxxxxx" style="width: 100%; padding: 8px; background: #3e3e42; border: 1px solid #555; color: #d4d4d4; border-radius: 4px; margin: 8px 0;">
                    <button onclick="IDE.savePlatformToken('digitalocean')" style="padding: 8px 16px; background: #007acc; border: none; color: white; border-radius: 4px; cursor: pointer;">Connect Digital Ocean</button>
                </div>
                
                <div style="margin-top: 20px; padding: 10px; background: #2d2d30; border-radius: 4px;">
                    <h4>Status</h4>
                    <div id="integration-status"></div>
                </div>
                
                <button onclick="this.parentElement.parentElement.remove()" style="padding: 8px 16px; background: #6c757d; border: none; color: white; border-radius: 4px; cursor: pointer; margin-top: 10px;">Close</button>
            </div>
        `;
        document.body.appendChild(modal);
        this.updateIntegrationStatus();
    },

    async savePlatformToken(platform) {
        try {
            if (platform === 'aws') {
                const key = document.getElementById('aws-key-input').value.trim();
                const secret = document.getElementById('aws-secret-input').value.trim();
                if (!key || !secret) {
                    alert('Please enter AWS credentials');
                    return;
                }
                localStorage.setItem('aws-access-key', key);
                localStorage.setItem('aws-secret-key', secret);
                await this.manager.configureAWS(key, secret);
                await this.manager.configureAI(key, secret);
                this.addTerminalLine('AWS configured successfully');
            } else if (platform === 'github') {
                const token = document.getElementById('github-token-input').value.trim();
                const owner = document.getElementById('github-owner-input').value.trim();
                const repo = document.getElementById('github-repo-input').value.trim();
                if (!token || !owner) {
                    alert('Please enter GitHub token and owner');
                    return;
                }
                localStorage.setItem('github-token', token);
                localStorage.setItem('github-owner', owner);
                if (repo) localStorage.setItem('github-repo', repo);
                await this.manager.configureGitHub(token, owner);
                this.addTerminalLine('GitHub configured successfully');
            } else if (platform === 'digitalocean') {
                const token = document.getElementById('do-token-input').value.trim();
                if (!token) {
                    alert('Please enter Digital Ocean token');
                    return;
                }
                localStorage.setItem('do-token', token);
                await this.manager.configureDigitalOcean(token);
                this.addTerminalLine('Digital Ocean configured successfully');
            }
            this.updateIntegrationStatus();
            alert(`${platform.toUpperCase()} connected successfully!`);
        } catch (error) {
            alert(`Error: ${error.message}`);
            this.addTerminalLine(`${platform} config error: ${error.message}`, 'error');
        }
    },

    updateIntegrationStatus() {
        const statusDiv = document.getElementById('integration-status');
        if (!statusDiv) return;
        const status = this.manager.getStatus();
        statusDiv.innerHTML = `
            <div style="margin: 5px 0;">AWS: ${status.aws}</div>
            <div style="margin: 5px 0;">AI: ${status.ai}</div>
            <div style="margin: 5px 0;">GitHub: ${status.github}</div>
            <div style="margin: 5px 0;">Digital Ocean: ${status.digitalocean}</div>
        `;
    },

    triggerAISuggestion() {
        // AI inline suggestions via Bedrock
    },

    toggleCommandPalette() {
        const palette = document.getElementById('command-palette');
        palette.classList.toggle('active');
        
        if (palette.classList.contains('active')) {
            document.getElementById('command-input').focus();
        }
    },

    loadSampleProject() {
        this.files.set('index.html', '<!DOCTYPE html>\n<html>\n<head>\n    <title>Sample</title>\n</head>\n<body>\n    <h1>Hello World</h1>\n</body>\n</html>');
        this.files.set('app.js', 'console.log("Hello from Ultra IDE!");');
        this.files.set('style.css', 'body { margin: 0; font-family: sans-serif; }');
        
        const fileTree = document.getElementById('file-tree');
        this.files.forEach((_, filename) => {
            const item = document.createElement('div');
            item.className = 'file-item';
            item.innerHTML = `<span class="file-icon">[-]</span>${filename}`;
            item.onclick = () => {
                this.currentFile = filename;
                this.addTab(filename);
                this.switchTab(filename);
            };
            fileTree.appendChild(item);
        });
    }
};



document.addEventListener('DOMContentLoaded', () => IDE.init());
