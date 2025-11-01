// BigDaddyG-Engine Configuration
// Toggle agents, trace overlays, and sandbox modes

export interface BigDaddyGConfig {
  // Agent Configuration
  agents: {
    enabled: string[];
    disabled: string[];
    maxConcurrent: number;
    fallbackEnabled: boolean;
  };
  
  // Trace Configuration
  traces: {
    enableOverlays: boolean;
    maxTraceHistory: number;
    enableVersionComparison: boolean;
    enableAgentFiltering: boolean;
  };
  
  // Sandbox Configuration
  sandbox: {
    enabled: boolean;
    isolatedExecution: boolean;
    resourceLimits: {
      maxMemoryMB: number;
      maxExecutionTimeMs: number;
      maxTokensPerRequest: number;
    };
  };
  
  // Performance Configuration
  performance: {
    enableWebGPU: boolean;
    enableWASM: boolean;
    streamingEnabled: boolean;
    cacheEnabled: boolean;
    maxCacheSizeMB: number;
    maxContextWindow: number;
  };
  
  // UI Configuration
  ui: {
    theme: 'matrix' | 'dark' | 'light';
    showIntrospection: boolean;
    showOrchestrationGraph: boolean;
    showTraceComparison: boolean;
    enableAnimations: boolean;
  };
  
  // Model Configuration
  models: {
    defaultModel: string;
    autoLoad: boolean;
    preloadModels: string[];
    maxConcurrentModels: number;
  };
}

export const defaultConfig: BigDaddyGConfig = {
  agents: {
    enabled: ['rawr', 'browser', 'parser', 'optimizer'],
    disabled: [],
    maxConcurrent: 5,
    fallbackEnabled: true
  },
  
  traces: {
    enableOverlays: true,
    maxTraceHistory: 1000,
    enableVersionComparison: true,
    enableAgentFiltering: true
  },
  
  sandbox: {
    enabled: false,
    isolatedExecution: false,
    resourceLimits: {
      maxMemoryMB: 1024,
      maxExecutionTimeMs: 30000,
      maxTokensPerRequest: 1000
    }
  },
  
  performance: {
    enableWebGPU: true,
    enableWASM: true,
    streamingEnabled: true,
    cacheEnabled: true,
    maxCacheSizeMB: 512,
    maxContextWindow: 2048
  },
  
  ui: {
    theme: 'matrix',
    showIntrospection: true,
    showOrchestrationGraph: true,
    showTraceComparison: true,
    enableAnimations: true
  },
  
  models: {
    defaultModel: 'rawr',
    autoLoad: true,
    preloadModels: ['rawr'],
    maxConcurrentModels: 3
  }
};

export class BigDaddyGConfigManager {
  private config: BigDaddyGConfig;
  
  constructor(initialConfig?: Partial<BigDaddyGConfig>) {
    this.config = { ...defaultConfig, ...initialConfig };
  }
  
  getConfig(): BigDaddyGConfig {
    return { ...this.config };
  }
  
  updateConfig(updates: Partial<BigDaddyGConfig>): void {
    this.config = { ...this.config, ...updates };
  }
  
  toggleAgent(agentId: string): void {
    const { enabled, disabled } = this.config.agents;
    
    if (enabled.includes(agentId)) {
      this.config.agents.enabled = enabled.filter(id => id !== agentId);
      this.config.agents.disabled.push(agentId);
    } else {
      this.config.agents.disabled = disabled.filter(id => id !== agentId);
      this.config.agents.enabled.push(agentId);
    }
  }
  
  toggleSandbox(): void {
    this.config.sandbox.enabled = !this.config.sandbox.enabled;
  }
  
  toggleWebGPU(): void {
    this.config.performance.enableWebGPU = !this.config.performance.enableWebGPU;
  }
  
  setTheme(theme: BigDaddyGConfig['ui']['theme']): void {
    this.config.ui.theme = theme;
  }
  
  validateConfig(): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    
    // Validate agent configuration
    if (this.config.agents.maxConcurrent < 1) {
      errors.push('maxConcurrent must be at least 1');
    }
    
    if (this.config.agents.enabled.length === 0) {
      errors.push('At least one agent must be enabled');
    }
    
    // Validate performance configuration
    if (this.config.performance.maxCacheSizeMB < 0) {
      errors.push('maxCacheSizeMB must be non-negative');
    }
    
    // Validate sandbox configuration
    if (this.config.sandbox.enabled) {
      if (this.config.sandbox.resourceLimits.maxMemoryMB < 100) {
        errors.push('Sandbox maxMemoryMB must be at least 100MB');
      }
      
      if (this.config.sandbox.resourceLimits.maxExecutionTimeMs < 1000) {
        errors.push('Sandbox maxExecutionTimeMs must be at least 1000ms');
      }
    }
    
    return {
      valid: errors.length === 0,
      errors
    };
  }
  
  exportConfig(): string {
    return JSON.stringify(this.config, null, 2);
  }
  
  importConfig(configJson: string): boolean {
    try {
      const importedConfig = JSON.parse(configJson);
      this.config = { ...defaultConfig, ...importedConfig };
      return true;
    } catch {
      return false;
    }
  }
}

export const configManager = new BigDaddyGConfigManager();
