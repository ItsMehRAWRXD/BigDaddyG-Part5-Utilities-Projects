window.ide.initializePortableToolchain = async function(config) {
    const PortableToolchainBridge = require('./portableToolchainBridge.js');
    
    this.toolchain = new PortableToolchainBridge();
    
    const result = await this.toolchain.initialize({
        keychainPath: config.keychainPath || 'd:/portable-llm-keychain/keychain.dat',
        roslynPath: config.roslynPath || 'd:/roslyn/csc.exe',
        beaconPaths: config.beaconPaths || [
            'd:/roslyn/csc.exe',
            'd:/portable-llm-keychain/keychain.dat'
        ]
    });
    
    this.addAIMessage('system', `Portable toolchain initialized: ${result.beacons} beacons active`);
    
    this.compileWithToolchain = async (sourcePath, outputPath) => {
        const compileResult = await this.toolchain.compileWithBeacons(sourcePath, outputPath);
        this.addAIMessage('system', `Compilation complete: ${compileResult.success ? 'SUCCESS' : 'FAILED'}`);
        return compileResult;
    };
    
    this.verifyBeacon = async (path) => {
        const verified = await this.toolchain.verifyBeacon(path);
        this.addAIMessage('system', `Beacon verification for ${path}: ${verified ? 'VALID' : 'INVALID'}`);
        return verified;
    };
    
    this.getToolchainStatus = () => {
        return this.toolchain.getStatus();
    };
    
    return result;
};

window.ide.initializeAllSystems = async function() {
    console.log('Master Rule: Initializing all systems...');

    try {
        if (typeof this.addAIMessage !== 'function') {
            this.addAIMessage = (sender, content) => {
                console.log(`[${sender}] ${content}`);
            };
        }

        if (typeof this.explainCode !== 'function') {
            this.explainCode = () => this.addAIMessage('system', 'ExplainCode not yet implemented.');
        }

        if (typeof this.sendAIMessage !== 'function') {
            this.sendAIMessage = (msg) => this.addAIMessage('user', msg);
        }

        if (typeof this.initCursorIntegration !== 'function') {
            this.initCursorIntegration = async () => {
                console.log('Initializing Cursor integration...');
                try {
                    const res = await fetch('http://localhost:7070/api/status');
                    const status = await res.json();
                    if (status.ready) {
                        this.cursorAgent = {
                            connect: async () => {
                                const r = await fetch('http://localhost:7070/api/connect', { method: 'POST' });
                                const d = await r.json();
                                this.addAIMessage('system', `Connected to Cursor: ${d.sessionId}`);
                            },
                            sendCode: async (code) => {
                                const r = await fetch('http://localhost:7070/api/code', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ code })
                                });
                                const d = await r.json();
                                this.addAIMessage('cursor', d.output || 'No response');
                            }
                        };
                        this.addAIMessage('system', 'Cursor agent is ready.');
                    } else {
                        this.addAIMessage('system', 'Cursor agent responded but is not ready.');
                    }
                } catch (err) {
                    console.error('Cursor connection failed:', err);
                    this.addAIMessage('system', 'Could not connect to Cursor agent.');
                }
            };
        }

        document.querySelectorAll('button[onclick]').forEach(btn => {
            const code = btn.getAttribute('onclick');
            try {
                new Function(code)();
            } catch (e) {
                console.warn('Auto-heal: fixing broken button', btn, e);
                btn.onclick = () => this.addAIMessage('system', `Button "${btn.textContent}" not yet wired.`);
            }
        });

        await this.initCursorIntegration();
        
        await this.initializePortableToolchain({
            keychainPath: 'd:/portable-llm-keychain/keychain.dat',
            roslynPath: 'd:/roslyn/csc.exe',
            beaconPaths: [
                'd:/roslyn/csc.exe',
                'd:/portable-llm-keychain/keychain.dat'
            ]
        });

        this.addAIMessage('system', 'All systems initialized.');
    } catch (err) {
        console.error('Master Rule failed:', err);
        this.addAIMessage('system', 'Master Rule encountered an error.');
    }
};
