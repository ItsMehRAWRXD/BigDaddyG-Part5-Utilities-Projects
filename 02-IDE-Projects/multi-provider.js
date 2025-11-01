class MultiAIProvider {
    constructor() {
        this.providers = {
            ollama: { url: 'http://localhost:11434/api/generate', key: null },
            lmstudio: { url: 'http://localhost:1234/v1/chat/completions', key: null },
            openai: { url: 'https://api.openai.com/v1/chat/completions', key: null },
            anthropic: { url: 'https://api.anthropic.com/v1/messages', key: null }
        };
        this.currentProvider = 'ollama';
    }

    async generateCode(prompt, provider = this.currentProvider, model = 'codellama') {
        const config = this.providers[provider];
        if (!config) throw new Error(`Unknown provider: ${provider}`);

        const body = this.buildRequest(provider, prompt, model);
        const headers = { 'Content-Type': 'application/json' };
        
        if (config.key) headers.Authorization = `Bearer ${config.key}`;

        const response = await fetch(config.url, {
            method: 'POST',
            headers,
            body: JSON.stringify(body)
        });

        const data = await response.json();
        return this.parseResponse(provider, data);
    }

    buildRequest(provider, prompt, model) {
        switch (provider) {
            case 'ollama':
                return { model, prompt, stream: false };
            case 'openai':
            case 'lmstudio':
                return { model, messages: [{ role: 'user', content: prompt }] };
            case 'anthropic':
                return { model, max_tokens: 1024, messages: [{ role: 'user', content: prompt }] };
        }
    }

    parseResponse(provider, data) {
        switch (provider) {
            case 'ollama':
                return data.response;
            case 'openai':
            case 'lmstudio':
                return data.choices[0].message.content;
            case 'anthropic':
                return data.content[0].text;
        }
    }

    setProvider(provider) {
        this.currentProvider = provider;
    }

    setApiKey(provider, key) {
        if (this.providers[provider]) {
            this.providers[provider].key = key;
        }
    }
}