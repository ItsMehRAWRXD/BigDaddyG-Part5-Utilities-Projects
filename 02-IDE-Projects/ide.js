class IDE {
    constructor() {
        this.workspacePath = 'D:\\';
        this.eventHandlers = new Map();
        this.clipboard = null;
        
        this.notifications = new NotificationSystem(this);
        this.aiProviderManager = new AIProviderManager(this);
        this.todoList = new TodoList(this);
        this.copilot = new CopilotIntegration(this);
        this.flowStateManager = new FlowStateManager(this);
        this.ghostTextManager = new GhostTextManager(this);
        this.copilotPanel = new CopilotPanel(this);
        this.livingCopilot = new LivingCopilot(this);
        this.flowStateManager = new FlowStateManager(this);
        this.amazonQRuleset = new AmazonQRuleset(this);
        this.chatPanel = new ChatPanel(this);
        this.agenticMode = new AgenticMode(this);
        this.agenticCopilot = new AgenticCopilot(this);
        this.inlineCopilot = new InlineCopilot(this);
        this.composerMode = new ComposerMode(this);
        this.themeManager = new ThemeManager(this);
        this.breadcrumbs = new Breadcrumbs(this);
        this.settings = new SettingsManager(this);
        this.commandPalette = new CommandPalette(this);
        this.activityBar = new ActivityBar(this);
        this.fileExplorer = new FileExplorer(this);
        this.searchPanel = new SearchPanel(this);
        this.gitPanel = new GitPanel(this);
        this.problemsPanel = new ProblemsPanel(this);
        this.extensionsPanel = new ExtensionsPanel(this);
        this.debugPanel = new DebugPanel(this);
        this.tabSystem = new TabSystem(this);
        this.sidebar = new Sidebar(this);
        this.bottomPanel = new BottomPanel(this);
        this.statusBar = new StatusBar(this);
        this.terminal = new Terminal(this);
        this.editor = new MonacoEditor(this);
        this.languageServer = new LanguageServerManager(this);
        
        // Expose IDE instance globally for debugging
        window.ideInstance = this;
        
        this.initialize();
    }

    async initialize() {
        console.log('Initializing MyCoPilot++ IDE...');
        
        // Initialize notification system first
        this.notifications.initialize();
        
        // Now load theme
        this.themeManager.initialize();
        
        await this.fileExplorer.initialize(this.workspacePath);
        
        this.sidebar.registerView('explorer', 'Explorer', this.fileExplorer);
        this.sidebar.registerView('search', 'Search', this.searchPanel);
        this.sidebar.registerView('git', 'Source Control', this.gitPanel);
        this.sidebar.registerView('chat', 'AI Chat', this.chatPanel);
        this.sidebar.registerView('extensions', 'Extensions', this.extensionsPanel);
        
        this.on('file-open', (filepath) => this.openFile(filepath));
        this.on('tab-activated', ({ tab }) => this.activateTab(tab));
        this.on('tab-closed', ({ tab }) => this.closeFile(tab.path));
        this.on('cursor-position-changed', ({ line, column }) => {
            this.statusBar.updatePosition(line, column);
        });
        
        this.setupGlobalShortcuts();
        this.render();
        
        // Show explorer after render
        setTimeout(() => {
            console.log('🔧 Showing file explorer...');
            this.sidebar.showView('explorer');
            this.sidebar.show();
        }, 500);
        
        // Show welcome notifications after render
        console.log('MyCoPilot++ IDE Ready!');
        
        this.notifications.showConnectionSuccess('AWS Builder ID', 'user@example.com');
        this.showWelcomeNotifications();
        
        // Initialize AI features
        await this.copilot.initialize();
        await this.agenticMode.initialize();
        this.agenticCopilot.initialize();
        this.inlineCopilot.initialize();
        
        // Start language server after IDE is ready
        await this.languageServer.startLanguageServer();
    }

    /*
    <iframe style="border-radius:12px" src="https://open.spotify.com/embed/album/5b2vVv5rPndcYSO1xKfq6y?utm_source=generator" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
*/    

    render() {
        const container = document.getElementById('ide-container');
        if (!container) {
            console.error('IDE container not found');
            return;
        }

        container.innerHTML = '';
        container.className = 'ide-container';

        const main = document.createElement('div');
        main.className = 'ide-main';

        const activityBarEl = this.activityBar.render();
        if (activityBarEl) main.appendChild(activityBarEl);
        
        const editorAndSidebar = document.createElement('div');
        editorAndSidebar.className = 'editor-and-sidebar';
        
        const sidebarEl = this.sidebar.render();
        if (sidebarEl) editorAndSidebar.appendChild(sidebarEl);

        const editorContainer = document.createElement('div');
        editorContainer.className = 'editor-container';
        
        const breadcrumbsEl = this.breadcrumbs.render();
        if (breadcrumbsEl) editorContainer.appendChild(breadcrumbsEl);
        
        const tabSystemEl = this.tabSystem.render();
        if (tabSystemEl) editorContainer.appendChild(tabSystemEl);
        
        editorAndSidebar.appendChild(editorContainer);
        main.appendChild(editorAndSidebar);

        container.appendChild(main);
        
        const bottomPanelEl = this.bottomPanel.render();
        if (bottomPanelEl) container.appendChild(bottomPanelEl);
        
        const statusBarEl = this.statusBar.render();
        if (statusBarEl) container.appendChild(statusBarEl);

        // Clear any existing tabs to prevent duplicates
        this.bottomPanel.tabs = [];
        this.bottomPanel.registerTab('terminal', 'TERMINAL', this.terminal);
        this.bottomPanel.registerTab('problems', 'PROBLEMS', this.problemsPanel);
        this.bottomPanel.registerTab('debug', 'DEBUG CONSOLE', this.debugPanel);
        this.bottomPanel.showTab('terminal');
    }

    setupGlobalShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'P') {
                e.preventDefault();
                this.commandPalette.open();
            }
            if (e.ctrlKey && e.key === ',') {
                e.preventDefault();
                this.settings.openSettingsPanel();
            }
            if (e.ctrlKey && e.key === 'b') {
                e.preventDefault();
                this.sidebar.toggle();
            }
            if (e.ctrlKey && e.key === 'j') {
                e.preventDefault();
                this.bottomPanel.toggle();
            }
            if (e.ctrlKey && e.key === '`') {
                e.preventDefault();
                this.bottomPanel.show();
                this.bottomPanel.showTab('terminal');
            }
            if (e.ctrlKey && e.key === 's') {
                e.preventDefault();
                this.saveActiveFile();
            }
            if (e.ctrlKey && e.key === 'w') {
                e.preventDefault();
                this.closeActiveTab();
            }
            if (e.ctrlKey && e.key === 'p') {
                e.preventDefault();
                this.openQuickOpen();
            }
            if (e.ctrlKey && e.key === 'f') {
                e.preventDefault();
                if (this.editor.activeEditor) {
                    this.editor.find();
                }
            }
            if (e.ctrlKey && e.key === 'h') {
                e.preventDefault();
                if (this.editor.activeEditor) {
                    this.editor.replace();
                }
            }
            if (e.ctrlKey && e.shiftKey && e.key === 'C') {
                e.preventDefault();
                this.copilot.toggle();
            }
            if (e.ctrlKey && e.shiftKey && e.key === 'M') {
                e.preventDefault();
                this.copilotPanel.toggle();
            }
            if (e.ctrlKey && e.shiftKey && e.key === 'A') {
                e.preventDefault();
                this.agenticMode.toggle();
            }
            if (e.ctrlKey && e.key === 'i') {
                e.preventDefault();
                this.composerMode.toggle();
            }
            if (e.ctrlKey && e.key === 't') {
                e.preventDefault();
                this.themeManager.toggleDarkLight();
            }
        });
    }

    async openFile(filepath) {
        console.log('Opening file:', filepath);
        
        const content = await this.readFile(filepath);
        const file = {
            path: filepath,
            name: filepath.split('/').pop(),
            content: content,
            isDirty: false
        };

        this.tabSystem.openTab(file);
        
        const editorGroup = document.querySelector('.editor-group[data-group="0"]');
        if (editorGroup) {
            editorGroup.innerHTML = '';
            const editorContainer = document.createElement('div');
            editorContainer.style.width = '100%';
            editorContainer.style.height = '100%';
            editorGroup.appendChild(editorContainer);
            
            this.editor.createEditor(editorContainer, file);
            
            const language = this.editor.detectLanguage(filepath);
            this.statusBar.updateLanguage(language);
            this.breadcrumbs.updateFile(filepath);
        }
    }

    async readFile(filepath) {
        try {
            const response = await fetch(`http://localhost:8080/api/read-file?path=${encodeURIComponent(filepath)}`);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            
            // Check if response is actually JSON
            const contentType = response.headers.get('content-type');
            if (!contentType || !contentType.includes('application/json')) {
                throw new Error('Response is not JSON. Content-Type: ' + contentType);
            }
            
            const data = await response.json();
            return data.content || '';
        } catch (error) {
            console.error('Error reading file:', error);
            return `// Error reading file: ${error.message}`;
        }
    }

    showWelcomeNotifications() {
        setTimeout(() => {
            this.notifications.info('Welcome to AmazonQ IDE!', {
                source: 'Version 1.0.0',
                duration: 6000,
                actions: [
                    {
                        label: 'Getting Started',
                        callback: () => {
                            console.log('Show getting started guide');
                        }
                    },
                    {
                        label: 'Documentation',
                        callback: () => {
                            console.log('Open documentation');
                        },
                        closeOnClick: false
                    }
                ]
            });
        }, 2000);
    }

    activateTab(tab) {
        console.log('Activating tab:', tab.name);
        this.editor.setActiveEditor(tab.path);
    }

    closeFile(filepath) {
        this.editor.closeEditor(filepath);
    }

    closeActiveTab() {
        if (this.tabSystem.activeTab) {
            this.tabSystem.closeTab(this.tabSystem.activeTab, this.tabSystem.activeGroup);
        }
    }

    saveActiveFile() {
        if (this.tabSystem.activeTab) {
            const content = this.editor.getValue(this.tabSystem.activeTab.path);
            console.log('Saving file:', this.tabSystem.activeTab.path, content);
            this.tabSystem.markDirty(this.tabSystem.activeTab.path, false);
            this.notifications.showFileOperationSuccess('save', this.tabSystem.activeTab.name);
        }
    }

    openQuickOpen() {
        console.log('Quick Open - Ctrl+P');
        this.commandPalette.open();
    }

    toggleChat() {
        this.sidebar.showView('chat');
        this.sidebar.show();
    }

    openChatPane() {
        console.log('Open Chat in Pane');
    }

    openChatEditor() {
        console.log('Open Chat as Editor');
    }

    newChat() {
        console.log('New Chat Session');
    }

    clearChat() {
        console.log('Clear Chat History');
    }

    exportChat() {
        console.log('Export Chat');
    }

    hideChatBadge() {
        console.log('Hide Chat Badge');
    }

    resetViews() {
        console.log('Reset View Locations');
    }

    moveActivityBarIcon(direction) {
        console.log('Move Activity Bar Icon:', direction);
    }

    toggleExplorer() {
        this.sidebar.showView('explorer');
        this.sidebar.show();
    }

    toggleSearch() {
        this.sidebar.showView('search');
        this.sidebar.show();
    }

    toggleSourceControl() {
        this.sidebar.showView('git');
        this.sidebar.show();
    }

    toggleExtensions() {
        this.sidebar.showView('extensions');
        this.sidebar.show();
    }

    closeChat() {
        console.log('Close Chat');
    }

    on(event, handler) {
        if (!this.eventHandlers.has(event)) {
            this.eventHandlers.set(event, []);
        }
        this.eventHandlers.get(event).push(handler);
    }

    emit(event, data) {
        const handlers = this.eventHandlers.get(event);
        if (handlers) {
            handlers.forEach(handler => handler(data));
        }
    }
}

// IDE initialization moved to index.html to ensure proper DOM ready handling
if (typeof module !== 'undefined') module.exports = IDE;

