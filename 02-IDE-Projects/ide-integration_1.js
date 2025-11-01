const fetch = require('node-fetch');

class AIWebProxyClient {
  constructor(baseUrl = 'http://localhost:3001') {
    this.baseUrl = baseUrl;
  }

  async ask(service, prompt) {
    const response = await fetch(`${this.baseUrl}/ask/${service}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    });
    
    if (!response.ok) {
      throw new Error(`AI service error: ${response.statusText}`);
    }
    
    return response.json();
  }

  async chatgpt(prompt) { return this.ask('chatgpt', prompt); }
  async claude(prompt) { return this.ask('claude', prompt); }
  async gemini(prompt) { return this.ask('gemini', prompt); }
  async kimi(prompt) { return this.ask('kimi', prompt); }

  async status() {
    const response = await fetch(`${this.baseUrl}/status`);
    return response.json();
  }
}

// IDE Integration Functions
function integrateWithAmazonQ() {
  if (typeof window !== 'undefined' && window.amazonQAutoApproveInstance) {
    const aiProxy = new AIWebProxyClient();
    
    window.amazonQAutoApproveInstance.aiProxy = aiProxy;
    
    // Add AI proxy commands to Amazon Q
    window.amazonQAutoApproveInstance.addCommand = function(service, prompt) {
      return aiProxy.ask(service, prompt).then(result => {
        this.addAIMessage('system', `${service.toUpperCase()}: ${result.reply}`);
        return result;
      });
    };
    
    console.log('AI Web Proxy integrated with Amazon Q');
  }
}

// Auto-integrate when loaded
if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', integrateWithAmazonQ);
  } else {
    integrateWithAmazonQ();
  }
}

module.exports = { AIWebProxyClient, integrateWithAmazonQ };