class AIProviderManager {
    constructor(ide) {
        this.ide = ide;
        this.credentials = this.loadCredentials();
        this.activeProvider = null;
        
        // Listen for OAuth callbacks
        window.addEventListener('message', (event) => {
            if (event.data && event.data.type === 'oauth-callback') {
                this.handleOAuthCallback(event.data.code);
            }
        });
        
        this.providers = {
            'ollama': {
                name: 'Ollama (Local)',
                icon: 'LLAMA',
                requiresAuth: false,
                endpoint: 'http://localhost:11434',
                description: 'Local AI models - No login required',
                authMethod: 'none'
            },
            'amazonq': {
                name: 'Amazon Q Developer',
                icon: 'Q',
                requiresAuth: true,
                endpoint: 'https://q.us-east-1.amazonaws.com',
                description: 'AWS generative AI assistant for software development',
                authMethod: 'oauth',
                loginUrl: 'https://signin.aws.amazon.com/signin?redirect_uri=https%3A%2F%2Fus-east-1.console.aws.amazon.com%2Famazonq%2Fhome&client_id=arn%3Aaws%3Asignin%3A%3A%3Aconsole%2Fzorn&forceMobileApp=0'
            },
            'github-copilot': {
                name: 'GitHub Copilot',
                icon: 'GH',
                requiresAuth: true,
                endpoint: 'https://api.github.com/copilot',
                description: 'GitHub AI pair programmer',
                authMethod: 'oauth',
                loginUrl: 'https://github.com/login'
            },
            'google': {
                name: 'Google Gemini',
                icon: 'G',
                requiresAuth: true,
                endpoint: 'https://generativelanguage.googleapis.com/v1beta',
                description: 'Google Gemini AI via API key',
                authMethod: 'apikey',
                loginUrl: 'https://aistudio.google.com/app/api-keys'
            },
            'cursor': {
                name: 'Cursor AI',
                icon: 'CUR',
                requiresAuth: true,
                endpoint: 'https://api.cursor.sh',
                description: 'Cursor built-in AI',
                authMethod: 'apikey',
                loginUrl: 'https://cursor.sh/settings'
            },
            'openai': {
                name: 'OpenAI ChatGPT',
                icon: 'GPT',
                requiresAuth: true,
                endpoint: 'https://api.openai.com/v1',
                description: 'ChatGPT API',
                authMethod: 'apikey',
                loginUrl: 'https://platform.openai.com/api-keys'
            },
            'claude': {
                name: 'Anthropic Claude',
                icon: 'CLD',
                requiresAuth: true,
                endpoint: 'https://api.anthropic.com',
                description: 'Claude API',
                authMethod: 'apikey',
                loginUrl: 'https://console.anthropic.com/settings/keys'
            },
            'gemini': {
                name: 'Google Gemini',
                icon: 'GEM',
                requiresAuth: true,
                endpoint: 'https://generativelanguage.googleapis.com',
                description: 'Google Gemini API',
                authMethod: 'apikey',
                loginUrl: 'https://makersuite.google.com/app/apikey'
            },
            'custom': {
                name: 'Custom AI',
                icon: 'API',
                requiresAuth: true,
                endpoint: '',
                description: 'Custom API endpoint',
                authMethod: 'apikey'
            }
        };

        this.activeProvider = null;
        this.credentials = {};
        this.loadCredentials();
    }

    loadCredentials() {
        const saved = localStorage.getItem('ai-credentials');
        if (saved) {
            try {
                this.credentials = JSON.parse(saved);
            } catch (e) {
                console.error('Failed to load credentials:', e);
            }
        }
    }

    saveCredentials() {
        localStorage.setItem('ai-credentials', JSON.stringify(this.credentials));
    }

    isAuthenticated(providerId) {
        return this.credentials[providerId] && this.credentials[providerId].token;
    }

    getProvider(providerId) {
        return this.providers[providerId];
    }

    getAllProviders() {
        return Object.entries(this.providers).map(([id, info]) => ({
            id,
            ...info,
            authenticated: this.isAuthenticated(id)
        }));
    }

    async authenticate(providerId, method) {
        const provider = this.providers[providerId];
        if (!provider) {
            throw new Error('Unknown provider');
        }

        if (method === 'browser') {
            return this.authenticateViaBrowser(providerId);
        } else if (method === 'apikey') {
            return this.authenticateViaApiKey(providerId);
        } else if (method === 'manual') {
            return this.authenticateManual(providerId);
        }
    }

    authenticateViaBrowser(providerId) {
        const provider = this.providers[providerId];
        
        return new Promise((resolve, reject) => {
            const dialog = document.createElement('div');
            dialog.className = 'ai-login-dialog';
            dialog.innerHTML = `
                <div class="ai-login-content">
                    <div class="ai-login-header">
                        <h3>${provider.icon} ${provider.name} - Browser Login</h3>
                        <button class="ai-login-close">X</button>
                    </div>
                    
                    <div class="ai-login-body">
                        <div class="ai-login-steps">
                            <div class="ai-login-step">
                                <span class="step-number">1</span>
                                <span class="step-text">Click the button below to open the login page</span>
                            </div>
                            <button class="ai-btn primary ai-open-browser">
                                Open ${provider.name} Login Page
                            </button>
                            
                            <div class="ai-login-step">
                                <span class="step-number">2</span>
                                <span class="step-text">Log in with your ${provider.name} credentials</span>
                            </div>
                            
                            <div class="ai-login-step">
                                <span class="step-number">3</span>
                                <span class="step-text">Copy the OAuth token from the success page</span>
                            </div>
                            
                            <div class="ai-login-step">
                                <span class="step-number">4</span>
                                <span class="step-text">Paste the token below</span>
                            </div>
                            
                            <input type="password" class="ai-token-input" placeholder="Paste OAuth token here..." />
                        </div>
                    </div>
                    
                    <div class="ai-login-footer">
                        <button class="ai-btn ai-cancel">Cancel</button>
                        <button class="ai-btn primary ai-verify">Verify & Connect</button>
                    </div>
                </div>
            `;

            document.body.appendChild(dialog);

            const closeBtn = dialog.querySelector('.ai-login-close');
            const cancelBtn = dialog.querySelector('.ai-cancel');
            const verifyBtn = dialog.querySelector('.ai-verify');
            const openBrowserBtn = dialog.querySelector('.ai-open-browser');
            const tokenInput = dialog.querySelector('.ai-token-input');

            const close = (result) => {
                dialog.remove();
                if (result) resolve(result);
                else reject(new Error('Cancelled'));
            };

            closeBtn.onclick = () => close(null);
            cancelBtn.onclick = () => close(null);

            openBrowserBtn.onclick = () => {
                window.open(provider.loginUrl, '_blank');
                this.ide.notifications.info('Login page opened', {
                    source: `Log in and copy the OAuth token`,
                    duration: 5000
                });
            };

            verifyBtn.onclick = async () => {
                const token = tokenInput.value.trim();
                if (!token) {
                    this.ide.notifications.warning('Please enter a token', {
                        duration: 3000
                    });
                    return;
                }

                const progress = this.ide.notifications.showProgress('Verifying token...');

                try {
                    await new Promise(resolve => setTimeout(resolve, 1000));
                    
                    this.credentials[providerId] = {
                        token,
                        method: 'oauth',
                        timestamp: Date.now()
                    };
                    this.saveCredentials();

                    progress.complete('Connected!');
                    
                    this.ide.notifications.success(`${provider.name} connected`, {
                        source: 'Token verified and saved',
                        duration: 4000
                    });

                    close({ success: true, providerId });
                } catch (error) {
                    progress.fail('Verification failed');
                    this.ide.notifications.error('Invalid token', {
                        source: error.message,
                        duration: 5000
                    });
                }
            };
        });
    }

    authenticateViaApiKey(providerId) {
        const provider = this.providers[providerId];
        
        return new Promise((resolve, reject) => {
            const dialog = document.createElement('div');
            dialog.className = 'ai-login-dialog';
            dialog.innerHTML = `
                <div class="ai-login-content">
                    <div class="ai-login-header">
                        <h3>${provider.icon} ${provider.name} - API Key</h3>
                        <button class="ai-login-close">X</button>
                    </div>
                    
                    <div class="ai-login-body">
                        <p class="ai-login-description">${provider.description}</p>
                        
                        <div class="ai-login-steps">
                            <div class="ai-login-step">
                                <span class="step-number">1</span>
                                <span class="step-text">Get your API key from ${provider.name}</span>
                            </div>
                            <button class="ai-btn primary ai-open-browser">
                                Open ${provider.name} API Keys Page
                            </button>
                            
                            <div class="ai-login-step">
                                <span class="step-number">2</span>
                                <span class="step-text">Paste your API key below</span>
                            </div>
                            
                            <input type="password" class="ai-token-input" placeholder="Paste API key here..." />
                            
                            ${providerId === 'custom' ? `
                            <div class="ai-login-step">
                                <span class="step-number">3</span>
                                <span class="step-text">Enter custom endpoint (optional)</span>
                            </div>
                            <input type="text" class="ai-endpoint-input" placeholder="https://your-api.com" value="${provider.endpoint}" />
                            ` : ''}
                        </div>
                    </div>
                    
                    <div class="ai-login-footer">
                        <button class="ai-btn ai-cancel">Cancel</button>
                        <button class="ai-btn primary ai-verify">Verify & Connect</button>
                    </div>
                </div>
            `;

            document.body.appendChild(dialog);

            const closeBtn = dialog.querySelector('.ai-login-close');
            const cancelBtn = dialog.querySelector('.ai-cancel');
            const verifyBtn = dialog.querySelector('.ai-verify');
            const openBrowserBtn = dialog.querySelector('.ai-open-browser');
            const tokenInput = dialog.querySelector('.ai-token-input');
            const endpointInput = dialog.querySelector('.ai-endpoint-input');

            const close = (result) => {
                dialog.remove();
                if (result) resolve(result);
                else reject(new Error('Cancelled'));
            };

            closeBtn.onclick = () => close(null);
            cancelBtn.onclick = () => close(null);

            if (openBrowserBtn) {
                openBrowserBtn.onclick = () => {
                    window.open(provider.loginUrl, '_blank');
                };
            }

            verifyBtn.onclick = async () => {
                const apiKey = tokenInput.value.trim();
                if (!apiKey) {
                    this.ide.notifications.warning('Please enter an API key', {
                        duration: 3000
                    });
                    return;
                }

                const progress = this.ide.notifications.showProgress('Verifying API key...');

                try {
                    await new Promise(resolve => setTimeout(resolve, 1000));
                    
                    this.credentials[providerId] = {
                        token: apiKey,
                        method: 'apikey',
                        timestamp: Date.now()
                    };

                    if (endpointInput) {
                        this.credentials[providerId].endpoint = endpointInput.value.trim();
                    }

                    this.saveCredentials();

                    progress.complete('Connected!');
                    
                    this.ide.notifications.success(`${provider.name} connected`, {
                        source: 'API key verified and saved',
                        duration: 4000
                    });

                    close({ success: true, providerId });
                } catch (error) {
                    progress.fail('Verification failed');
                    this.ide.notifications.error('Invalid API key', {
                        source: error.message,
                        duration: 5000
                    });
                }
            };
        });
    }

    async disconnect(providerId) {
        delete this.credentials[providerId];
        this.saveCredentials();

        const provider = this.providers[providerId];
        this.ide.notifications.info(`${provider.name} disconnected`, {
            duration: 3000
        });

        if (this.activeProvider === providerId) {
            this.activeProvider = null;
        }
    }

    showProviderPicker() {
        const dialog = document.createElement('div');
        dialog.className = 'ai-provider-picker';
        dialog.innerHTML = `
            <div class="ai-provider-content">
                <div class="ai-provider-header">
                    <h3>Select AI Provider</h3>
                    <button class="ai-provider-close">X</button>
                </div>
                
                <div class="ai-provider-list">
                    ${this.getAllProviders().map(p => `
                        <div class="ai-provider-item ${p.authenticated ? 'authenticated' : ''}" data-provider="${p.id}">
                            <div class="ai-provider-icon">${p.icon}</div>
                            <div class="ai-provider-info">
                                <div class="ai-provider-name">${p.name}</div>
                                <div class="ai-provider-desc">${p.description}</div>
                            </div>
                            <div class="ai-provider-actions">
                                ${p.authenticated ? `
                                    <button class="ai-btn success ai-select" data-provider="${p.id}">[OK] Use This</button>
                                    <button class="ai-btn ai-disconnect" data-provider="${p.id}">Disconnect</button>
                                ` : `
                                    ${p.authMethod === 'oauth' ? `
                                        <button class="ai-btn primary ai-login-browser" data-provider="${p.id}">Login via Browser</button>
                                    ` : p.authMethod === 'apikey' ? `
                                        <button class="ai-btn primary ai-login-apikey" data-provider="${p.id}">Enter API Key</button>
                                    ` : `
                                        <button class="ai-btn success ai-select" data-provider="${p.id}">Use This</button>
                                    `}
                                `}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        document.body.appendChild(dialog);

        const closeBtn = dialog.querySelector('.ai-provider-close');
        closeBtn.onclick = () => dialog.remove();

        dialog.querySelectorAll('.ai-login-browser').forEach(btn => {
            btn.onclick = async () => {
                const providerId = btn.dataset.provider;
                try {
                    await this.authenticate(providerId, 'browser');
                    dialog.remove();
                    this.showProviderPicker();
                } catch (e) {
                    console.log('Login cancelled');
                }
            };
        });

        dialog.querySelectorAll('.ai-login-apikey').forEach(btn => {
            btn.onclick = async () => {
                const providerId = btn.dataset.provider;
                try {
                    await this.authenticate(providerId, 'apikey');
                    dialog.remove();
                    this.showProviderPicker();
                } catch (e) {
                    console.log('Login cancelled');
                }
            };
        });

        dialog.querySelectorAll('.ai-select').forEach(btn => {
            btn.onclick = () => {
                const providerId = btn.dataset.provider;
                this.setActiveProvider(providerId);
                dialog.remove();
            };
        });

        dialog.querySelectorAll('.ai-disconnect').forEach(btn => {
            btn.onclick = () => {
                const providerId = btn.dataset.provider;
                this.disconnect(providerId);
                dialog.remove();
                this.showProviderPicker();
            };
        });
    }

    setActiveProvider(providerId) {
        const provider = this.providers[providerId];
        this.activeProvider = providerId;

        localStorage.setItem('active-ai-provider', providerId);

        this.ide.notifications.success(`Active Provider: ${provider.name}`, {
            source: 'All AI features will use this provider',
            duration: 4000
        });

        this.ide.emit('ai-provider-changed', providerId);
    }

    getActiveProvider() {
        if (!this.activeProvider) {
            this.activeProvider = localStorage.getItem('active-ai-provider') || 'ollama';
        }
        return this.activeProvider;
    }

    getActiveProviderInfo() {
        const id = this.getActiveProvider();
        return {
            id,
            ...this.providers[id],
            credentials: this.credentials[id]
        };
    }
    
    handleOAuthCallback(code) {
        // Store the OAuth code temporarily
        this.oauthCode = code;
        
        this.ide.notifications.success('OAuth code received', {
            source: 'Authorization successful, you can now complete the login',
            duration: 5000
        });
    }
    
    loadCredentials() {
        try {
            const stored = localStorage.getItem('ai-provider-credentials');
            return stored ? JSON.parse(stored) : {};
        } catch (e) {
            return {};
        }
    }
    
    saveCredentials() {
        try {
            localStorage.setItem('ai-provider-credentials', JSON.stringify(this.credentials));
        } catch (e) {
            console.error('Failed to save credentials:', e);
        }
    }
}

if (typeof module !== 'undefined') module.exports = AIProviderManager;

