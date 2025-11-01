class SettingsManager {
    constructor(ide) {
        this.ide = ide;
        this.settings = this.loadSettings();
        this.defaultSettings = this.getDefaults();
    }

    getDefaults() {
        return {
            general: {
                theme: 'dark',
                fontSize: 14,
                fontFamily: 'Consolas, monospace',
                fontLigatures: true,
                iconTheme: 'default',
                autoSave: 'afterDelay',
                autoSaveDelay: 1000,
                tabSize: 4
            },
            features: {
                aiAutocomplete: true,
                suggestionDelay: 300,
                partialAccepts: true,
                agentStickiness: true,
                autoScroll: true,
                autoApply: false,
                collapseLabels: false,
                showTooltips: true,
                autoSelection: true,
                inlineEdit: true,
                terminalHover: true
            },
            models: {
                chatModel: 'gpt-4',
                autocompleteModel: 'gpt-3.5-turbo',
                longContextModel: 'claude-sonnet',
                apiKey: '',
                customEndpoint: '',
                timeout: 30000,
                tokenLimit: 4096
            },
            rules: {
                globalRules: [],
                projectRules: [],
                codeStyle: 'standard',
                namingConvention: 'camelCase'
            },
            privacy: {
                telemetry: false,
                errorReporting: false,
                codeTraining: false,
                privacyMode: true
            },
            beta: {
                agentMode: false,
                advancedIndexing: false,
                multiFileRefactor: false
            },
            advanced: {
                indexNewFiles: true,
                gitGraph: true,
                memoryLimit: 2048,
                debugMode: false
            }
        };
    }

    loadSettings() {
        const saved = localStorage.getItem('amazonq-settings');
        return saved ? JSON.parse(saved) : this.getDefaults();
    }

    saveSettings() {
        localStorage.setItem('amazonq-settings', JSON.stringify(this.settings));
        this.applySettings();
    }

    applySettings() {
        document.documentElement.style.setProperty('--font-size', this.settings.general.fontSize + 'px');
        document.documentElement.style.setProperty('--font-family', this.settings.general.fontFamily);
        document.body.className = this.settings.general.theme + '-theme';
    }

    get(category, key) {
        return this.settings[category]?.[key];
    }

    set(category, key, value) {
        if (!this.settings[category]) this.settings[category] = {};
        this.settings[category][key] = value;
        this.saveSettings();
    }

    reset(category) {
        this.settings[category] = this.defaultSettings[category];
        this.saveSettings();
    }

    export() {
        return JSON.stringify(this.settings, null, 2);
    }

    import(json) {
        try {
            this.settings = JSON.parse(json);
            this.saveSettings();
            return true;
        } catch (e) {
            return false;
        }
    }

    openSettingsPanel() {
        const panel = document.createElement('div');
        panel.className = 'settings-panel';
        panel.innerHTML = `
            <div class="settings-header">
                <h2>Settings</h2>
                <input type="text" class="settings-search" placeholder="Search settings...">
                <button class="close-settings">×</button>
            </div>
            <div class="settings-content">
                <div class="settings-sidebar">
                    <div class="settings-tab active" data-tab="general">General</div>
                    <div class="settings-tab" data-tab="features">Features</div>
                    <div class="settings-tab" data-tab="models">Models</div>
                    <div class="settings-tab" data-tab="rules">Rules</div>
                    <div class="settings-tab" data-tab="privacy">Privacy</div>
                    <div class="settings-tab" data-tab="beta">Beta</div>
                    <div class="settings-tab" data-tab="advanced">Advanced</div>
                </div>
                <div class="settings-main">
                    ${this.renderTab('general')}
                </div>
            </div>
        `;

        document.body.appendChild(panel);
        this.attachEventListeners(panel);
    }

    renderTab(tab) {
        const renderers = {
            general: () => this.renderGeneral(),
            features: () => this.renderFeatures(),
            models: () => this.renderModels(),
            rules: () => this.renderRules(),
            privacy: () => this.renderPrivacy(),
            beta: () => this.renderBeta(),
            advanced: () => this.renderAdvanced()
        };
        return renderers[tab]();
    }

    renderGeneral() {
        return `
            <div class="settings-section">
                <h3>Appearance</h3>
                ${this.renderSelect('general', 'theme', 'Theme', ['dark', 'light'])}
                ${this.renderNumber('general', 'fontSize', 'Font Size', 10, 24)}
                ${this.renderText('general', 'fontFamily', 'Font Family')}
                ${this.renderToggle('general', 'fontLigatures', 'Font Ligatures')}
                
                <h3>Workspace</h3>
                ${this.renderSelect('general', 'autoSave', 'Auto Save', ['off', 'afterDelay', 'onFocusChange'])}
                ${this.renderNumber('general', 'autoSaveDelay', 'Auto Save Delay (ms)', 100, 5000)}
                ${this.renderNumber('general', 'tabSize', 'Tab Size', 2, 8)}
            </div>
        `;
    }

    renderFeatures() {
        return `
            <div class="settings-section">
                <h3>AI Autocomplete</h3>
                ${this.renderToggle('features', 'aiAutocomplete', 'Enable AI Autocomplete')}
                ${this.renderNumber('features', 'suggestionDelay', 'Suggestion Delay (ms)', 0, 1000)}
                ${this.renderToggle('features', 'partialAccepts', 'Partial Accepts')}
                
                <h3>Chat & Composer</h3>
                ${this.renderToggle('features', 'agentStickiness', 'Agent Stickiness')}
                ${this.renderToggle('features', 'autoScroll', 'Auto-scroll to Bottom')}
                ${this.renderToggle('features', 'autoApply', 'Auto-apply to Out-of-context Files')}
                ${this.renderToggle('features', 'showTooltips', 'Show Tooltips')}
                
                <h3>Code Actions</h3>
                ${this.renderToggle('features', 'autoSelection', 'Auto-selection')}
                ${this.renderToggle('features', 'inlineEdit', 'Inline Edit')}
                
                <h3>Terminal</h3>
                ${this.renderToggle('features', 'terminalHover', 'Show Terminal Hover Tips')}
            </div>
        `;
    }

    renderModels() {
        return `
            <div class="settings-section">
                <h3>Model Selection</h3>
                ${this.renderSelect('models', 'chatModel', 'Chat Model', ['gpt-4', 'gpt-3.5-turbo', 'claude-sonnet', 'claude-opus'])}
                ${this.renderSelect('models', 'autocompleteModel', 'Autocomplete Model', ['gpt-3.5-turbo', 'gpt-4'])}
                ${this.renderSelect('models', 'longContextModel', 'Long Context Model', ['claude-sonnet', 'claude-opus', 'gpt-4'])}
                
                <h3>API Configuration</h3>
                ${this.renderPassword('models', 'apiKey', 'API Key')}
                ${this.renderText('models', 'customEndpoint', 'Custom Endpoint')}
                ${this.renderNumber('models', 'timeout', 'Request Timeout (ms)', 5000, 60000)}
                ${this.renderNumber('models', 'tokenLimit', 'Token Limit', 1024, 8192)}
            </div>
        `;
    }

    renderRules() {
        return `
            <div class="settings-section">
                <h3>Code Style</h3>
                ${this.renderSelect('rules', 'codeStyle', 'Code Style', ['standard', 'airbnb', 'google'])}
                ${this.renderSelect('rules', 'namingConvention', 'Naming Convention', ['camelCase', 'snake_case', 'PascalCase'])}
                
                <h3>Custom Rules</h3>
                <button class="add-rule-btn">Add Rule</button>
                <div class="rules-list"></div>
            </div>
        `;
    }

    renderPrivacy() {
        return `
            <div class="settings-section">
                <h3>Data Sharing</h3>
                ${this.renderToggle('privacy', 'telemetry', 'Telemetry')}
                ${this.renderToggle('privacy', 'errorReporting', 'Error Reporting')}
                
                <h3>AI Privacy</h3>
                ${this.renderToggle('privacy', 'codeTraining', 'Code Training Opt-out')}
                ${this.renderToggle('privacy', 'privacyMode', 'Privacy Mode')}
            </div>
        `;
    }

    renderBeta() {
        return `
            <div class="settings-section">
                <h3>Experimental Features</h3>
                ${this.renderToggle('beta', 'agentMode', 'Agent Mode Improvements')}
                ${this.renderToggle('beta', 'advancedIndexing', 'Advanced Indexing')}
                ${this.renderToggle('beta', 'multiFileRefactor', 'Multi-file Refactoring')}
            </div>
        `;
    }

    renderAdvanced() {
        return `
            <div class="settings-section">
                <h3>Codebase Indexing</h3>
                ${this.renderToggle('advanced', 'indexNewFiles', 'Index New Files')}
                ${this.renderToggle('advanced', 'gitGraph', 'Git Graph Relations')}
                
                <h3>Performance</h3>
                ${this.renderNumber('advanced', 'memoryLimit', 'Memory Limit (MB)', 512, 4096)}
                
                <h3>Developer Tools</h3>
                ${this.renderToggle('advanced', 'debugMode', 'Debug Mode')}
            </div>
        `;
    }

    renderToggle(category, key, label) {
        const checked = this.settings[category][key] ? 'checked' : '';
        return `
            <div class="setting-item">
                <label>${label}</label>
                <label class="toggle">
                    <input type="checkbox" data-category="${category}" data-key="${key}" ${checked}>
                    <span class="toggle-slider"></span>
                </label>
            </div>
        `;
    }

    renderSelect(category, key, label, options) {
        const value = this.settings[category][key];
        const optionsHtml = options.map(opt => 
            `<option value="${opt}" ${opt === value ? 'selected' : ''}>${opt}</option>`
        ).join('');
        return `
            <div class="setting-item">
                <label>${label}</label>
                <select data-category="${category}" data-key="${key}">${optionsHtml}</select>
            </div>
        `;
    }

    renderNumber(category, key, label, min, max) {
        const value = this.settings[category][key];
        return `
            <div class="setting-item">
                <label>${label}</label>
                <input type="number" min="${min}" max="${max}" value="${value}" 
                       data-category="${category}" data-key="${key}">
            </div>
        `;
    }

    renderText(category, key, label) {
        const value = this.settings[category][key];
        return `
            <div class="setting-item">
                <label>${label}</label>
                <input type="text" value="${value}" data-category="${category}" data-key="${key}">
            </div>
        `;
    }

    renderPassword(category, key, label) {
        const value = this.settings[category][key];
        return `
            <div class="setting-item">
                <label>${label}</label>
                <input type="password" value="${value}" data-category="${category}" data-key="${key}">
            </div>
        `;
    }

    attachEventListeners(panel) {
        panel.querySelector('.close-settings').onclick = () => panel.remove();
        
        panel.querySelectorAll('.settings-tab').forEach(tab => {
            tab.onclick = () => {
                panel.querySelectorAll('.settings-tab').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                panel.querySelector('.settings-main').innerHTML = this.renderTab(tab.dataset.tab);
                this.attachInputListeners(panel);
            };
        });

        this.attachInputListeners(panel);
        this.attachSearchListener(panel);
    }

    attachInputListeners(panel) {
        panel.querySelectorAll('input[type="checkbox"]').forEach(input => {
            input.onchange = (e) => {
                this.set(e.target.dataset.category, e.target.dataset.key, e.target.checked);
            };
        });

        panel.querySelectorAll('select, input[type="number"], input[type="text"], input[type="password"]').forEach(input => {
            input.onchange = (e) => {
                const value = input.type === 'number' ? parseInt(e.target.value) : e.target.value;
                this.set(e.target.dataset.category, e.target.dataset.key, value);
            };
        });
    }

    attachSearchListener(panel) {
        const search = panel.querySelector('.settings-search');
        search.oninput = (e) => {
            const query = e.target.value.toLowerCase();
            panel.querySelectorAll('.setting-item').forEach(item => {
                const text = item.textContent.toLowerCase();
                item.style.display = text.includes(query) ? 'flex' : 'none';
            });
        };
    }
}

if (typeof module !== 'undefined') module.exports = SettingsManager;
