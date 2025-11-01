import React, { useState, useEffect, useCallback } from 'react';
import { configManager, BigDaddyGConfig } from '../BigDaddyGEngine.config';
import { useToastNotifications } from '../hooks';

interface ConfigPanelProps {
  onConfigChange?: (config: BigDaddyGConfig) => void;
  className?: string;
}

export const ConfigPanel: React.FC<ConfigPanelProps> = ({ 
  onConfigChange, 
  className = '' 
}) => {
  const [config, setConfig] = useState<BigDaddyGConfig>(configManager.getConfig());
  const [isExpanded, setIsExpanded] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const { showSuccess, showError, showInfo } = useToastNotifications();

  // Update config when external changes occur
  useEffect(() => {
    const handleConfigChange = () => {
      setConfig(configManager.getConfig());
      onConfigChange?.(configManager.getConfig());
    };

    // Listen for config changes (in a real app, this might be an event emitter)
    const interval = setInterval(() => {
      const currentConfig = configManager.getConfig();
      if (JSON.stringify(currentConfig) !== JSON.stringify(config)) {
        handleConfigChange();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [config, onConfigChange]);

  // Validate config whenever it changes
  useEffect(() => {
    const validation = configManager.validateConfig();
    setValidationErrors(validation.errors);
  }, [config]);

  const updateConfig = useCallback((updates: Partial<BigDaddyGConfig>) => {
    configManager.updateConfig(updates);
    setConfig(configManager.getConfig());
    onConfigChange?.(configManager.getConfig());
    showSuccess('Configuration updated');
  }, [onConfigChange, showSuccess]);

  const toggleAgent = useCallback((agentId: string) => {
    configManager.toggleAgent(agentId);
    setConfig(configManager.getConfig());
    onConfigChange?.(configManager.getConfig());
    showInfo(`Agent ${agentId} toggled`);
  }, [onConfigChange, showInfo]);

  const toggleSandbox = useCallback(() => {
    configManager.toggleSandbox();
    setConfig(configManager.getConfig());
    onConfigChange?.(configManager.getConfig());
    showInfo(`Sandbox ${config.sandbox.enabled ? 'disabled' : 'enabled'}`);
  }, [config.sandbox.enabled, onConfigChange, showInfo]);

  const toggleWebGPU = useCallback(() => {
    configManager.toggleWebGPU();
    setConfig(configManager.getConfig());
    onConfigChange?.(configManager.getConfig());
    showInfo(`WebGPU ${config.performance.enableWebGPU ? 'disabled' : 'enabled'}`);
  }, [config.performance.enableWebGPU, onConfigChange, showInfo]);

  const setTheme = useCallback((theme: BigDaddyGConfig['ui']['theme']) => {
    configManager.setTheme(theme);
    setConfig(configManager.getConfig());
    onConfigChange?.(configManager.getConfig());
    showSuccess(`Theme changed to ${theme}`);
  }, [onConfigChange, showSuccess]);

  const exportConfig = useCallback(() => {
    const exported = configManager.exportConfig();
    navigator.clipboard.writeText(exported).then(() => {
      showSuccess('Configuration copied to clipboard');
    }).catch(() => {
      showError('Failed to copy to clipboard');
    });
  }, [showSuccess, showError]);

  const importConfig = useCallback((configJson: string) => {
    const success = configManager.importConfig(configJson);
    if (success) {
      setConfig(configManager.getConfig());
      onConfigChange?.(configManager.getConfig());
      showSuccess('Configuration imported successfully');
    } else {
      showError('Invalid configuration format');
    }
  }, [onConfigChange, showSuccess, showError]);

  const resetConfig = useCallback(() => {
    if (confirm('Reset configuration to defaults?')) {
      configManager.updateConfig({});
      setConfig(configManager.getConfig());
      onConfigChange?.(configManager.getConfig());
      showInfo('Configuration reset to defaults');
    }
  }, [onConfigChange, showInfo]);

  return (
    <div className={`config-panel ${className}`}>
      <div className="config-header">
        <h3>🧠 BigDaddyG Configuration</h3>
        <div className="config-controls">
          <button 
            className="toggle-btn"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? '▼' : '▶'} {isExpanded ? 'Collapse' : 'Expand'}
          </button>
          <button 
            className="export-btn"
            onClick={() => setShowExport(!showExport)}
          >
            {showExport ? 'Hide' : 'Show'} Export
          </button>
        </div>
      </div>

      {validationErrors.length > 0 && (
        <div className="validation-errors">
          <h4>⚠️ Configuration Issues:</h4>
          {validationErrors.map((error, index) => (
            <div key={index} className="error-item">{error}</div>
          ))}
        </div>
      )}

      {isExpanded && (
        <div className="config-sections">
          {/* Agent Configuration */}
          <section className="config-section">
            <h4>🤖 Agents</h4>
            <div className="agent-controls">
              <div className="agent-list">
                <label>Enabled Agents:</label>
                {config.agents.enabled.map(agentId => (
                  <div key={agentId} className="agent-item enabled">
                    <span>{agentId}</span>
                    <button 
                      onClick={() => toggleAgent(agentId)}
                      className="toggle-agent-btn"
                    >
                      Disable
                    </button>
                  </div>
                ))}
              </div>
              <div className="agent-list">
                <label>Disabled Agents:</label>
                {config.agents.disabled.map(agentId => (
                  <div key={agentId} className="agent-item disabled">
                    <span>{agentId}</span>
                    <button 
                      onClick={() => toggleAgent(agentId)}
                      className="toggle-agent-btn"
                    >
                      Enable
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <div className="agent-settings">
              <label>
                Max Concurrent:
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={config.agents.maxConcurrent}
                  onChange={(e) => updateConfig({
                    agents: { ...config.agents, maxConcurrent: parseInt(e.target.value) }
                  })}
                />
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={config.agents.fallbackEnabled}
                  onChange={(e) => updateConfig({
                    agents: { ...config.agents, fallbackEnabled: e.target.checked }
                  })}
                />
                Fallback Enabled
              </label>
            </div>
          </section>

          {/* Performance Configuration */}
          <section className="config-section">
            <h4>⚡ Performance</h4>
            <div className="performance-controls">
              <label>
                <input
                  type="checkbox"
                  checked={config.performance.enableWebGPU}
                  onChange={toggleWebGPU}
                />
                Enable WebGPU
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={config.performance.enableWASM}
                  onChange={(e) => updateConfig({
                    performance: { ...config.performance, enableWASM: e.target.checked }
                  })}
                />
                Enable WASM
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={config.performance.streamingEnabled}
                  onChange={(e) => updateConfig({
                    performance: { ...config.performance, streamingEnabled: e.target.checked }
                  })}
                />
                Streaming Enabled
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={config.performance.cacheEnabled}
                  onChange={(e) => updateConfig({
                    performance: { ...config.performance, cacheEnabled: e.target.checked }
                  })}
                />
                Cache Enabled
              </label>
              <label>
                Max Cache Size (MB):
                <input
                  type="number"
                  min="0"
                  max="2048"
                  value={config.performance.maxCacheSizeMB}
                  onChange={(e) => updateConfig({
                    performance: { ...config.performance, maxCacheSizeMB: parseInt(e.target.value) }
                  })}
                />
              </label>
            </div>
          </section>

          {/* Sandbox Configuration */}
          <section className="config-section">
            <h4>🏗️ Sandbox</h4>
            <div className="sandbox-controls">
              <label>
                <input
                  type="checkbox"
                  checked={config.sandbox.enabled}
                  onChange={toggleSandbox}
                />
                Sandbox Enabled
              </label>
              {config.sandbox.enabled && (
                <div className="sandbox-settings">
                  <label>
                    <input
                      type="checkbox"
                      checked={config.sandbox.isolatedExecution}
                      onChange={(e) => updateConfig({
                        sandbox: { ...config.sandbox, isolatedExecution: e.target.checked }
                      })}
                    />
                    Isolated Execution
                  </label>
                  <label>
                    Max Memory (MB):
                    <input
                      type="number"
                      min="100"
                      max="8192"
                      value={config.sandbox.resourceLimits.maxMemoryMB}
                      onChange={(e) => updateConfig({
                        sandbox: {
                          ...config.sandbox,
                          resourceLimits: {
                            ...config.sandbox.resourceLimits,
                            maxMemoryMB: parseInt(e.target.value)
                          }
                        }
                      })}
                    />
                  </label>
                  <label>
                    Max Execution Time (ms):
                    <input
                      type="number"
                      min="1000"
                      max="300000"
                      value={config.sandbox.resourceLimits.maxExecutionTimeMs}
                      onChange={(e) => updateConfig({
                        sandbox: {
                          ...config.sandbox,
                          resourceLimits: {
                            ...config.sandbox.resourceLimits,
                            maxExecutionTimeMs: parseInt(e.target.value)
                          }
                        }
                      })}
                    />
                  </label>
                  <label>
                    Max Tokens per Request:
                    <input
                      type="number"
                      min="100"
                      max="10000"
                      value={config.sandbox.resourceLimits.maxTokensPerRequest}
                      onChange={(e) => updateConfig({
                        sandbox: {
                          ...config.sandbox,
                          resourceLimits: {
                            ...config.sandbox.resourceLimits,
                            maxTokensPerRequest: parseInt(e.target.value)
                          }
                        }
                      })}
                    />
                  </label>
                </div>
              )}
            </div>
          </section>

          {/* UI Configuration */}
          <section className="config-section">
            <h4>🎨 UI</h4>
            <div className="ui-controls">
              <label>
                Theme:
                <select
                  value={config.ui.theme}
                  onChange={(e) => setTheme(e.target.value as BigDaddyGConfig['ui']['theme'])}
                >
                  <option value="matrix">Matrix</option>
                  <option value="dark">Dark</option>
                  <option value="light">Light</option>
                </select>
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={config.ui.showIntrospection}
                  onChange={(e) => updateConfig({
                    ui: { ...config.ui, showIntrospection: e.target.checked }
                  })}
                />
                Show Introspection
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={config.ui.showOrchestrationGraph}
                  onChange={(e) => updateConfig({
                    ui: { ...config.ui, showOrchestrationGraph: e.target.checked }
                  })}
                />
                Show Orchestration Graph
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={config.ui.showTraceComparison}
                  onChange={(e) => updateConfig({
                    ui: { ...config.ui, showTraceComparison: e.target.checked }
                  })}
                />
                Show Trace Comparison
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={config.ui.enableAnimations}
                  onChange={(e) => updateConfig({
                    ui: { ...config.ui, enableAnimations: e.target.checked }
                  })}
                />
                Enable Animations
              </label>
            </div>
          </section>

          {/* Trace Configuration */}
          <section className="config-section">
            <h4>🔍 Traces</h4>
            <div className="trace-controls">
              <label>
                <input
                  type="checkbox"
                  checked={config.traces.enableOverlays}
                  onChange={(e) => updateConfig({
                    traces: { ...config.traces, enableOverlays: e.target.checked }
                  })}
                />
                Enable Overlays
              </label>
              <label>
                Max Trace History:
                <input
                  type="number"
                  min="100"
                  max="10000"
                  value={config.traces.maxTraceHistory}
                  onChange={(e) => updateConfig({
                    traces: { ...config.traces, maxTraceHistory: parseInt(e.target.value) }
                  })}
                />
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={config.traces.enableVersionComparison}
                  onChange={(e) => updateConfig({
                    traces: { ...config.traces, enableVersionComparison: e.target.checked }
                  })}
                />
                Enable Version Comparison
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={config.traces.enableAgentFiltering}
                  onChange={(e) => updateConfig({
                    traces: { ...config.traces, enableAgentFiltering: e.target.checked }
                  })}
                />
                Enable Agent Filtering
              </label>
            </div>
          </section>

          {/* Model Configuration */}
          <section className="config-section">
            <h4>🧠 Models</h4>
            <div className="model-controls">
              <label>
                Default Model:
                <input
                  type="text"
                  value={config.models.defaultModel}
                  onChange={(e) => updateConfig({
                    models: { ...config.models, defaultModel: e.target.value }
                  })}
                />
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={config.models.autoLoad}
                  onChange={(e) => updateConfig({
                    models: { ...config.models, autoLoad: e.target.checked }
                  })}
                />
                Auto Load
              </label>
              <label>
                Max Concurrent Models:
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={config.models.maxConcurrentModels}
                  onChange={(e) => updateConfig({
                    models: { ...config.models, maxConcurrentModels: parseInt(e.target.value) }
                  })}
                />
              </label>
            </div>
          </section>
        </div>
      )}

      {showExport && (
        <div className="config-export">
          <h4>📋 Configuration Export/Import</h4>
          <div className="export-controls">
            <button onClick={exportConfig} className="export-btn">
              📋 Copy to Clipboard
            </button>
            <button onClick={resetConfig} className="reset-btn">
              🔄 Reset to Defaults
            </button>
          </div>
          <pre className="config-json">
            {configManager.exportConfig()}
          </pre>
        </div>
      )}

      <style>{`
        .config-panel {
          background-color: #1a1a1a;
          border: 1px solid #00ff00;
          border-radius: 8px;
          padding: 15px;
          margin-top: 20px;
          box-shadow: 0 0 10px rgba(0, 255, 0, 0.5);
          color: #00ff00;
          font-family: 'Courier New', monospace;
        }

        .config-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
          border-bottom: 1px solid rgba(0, 255, 0, 0.3);
          padding-bottom: 10px;
        }

        .config-header h3 {
          color: #00ff00;
          font-size: 1.2em;
          margin: 0;
        }

        .config-controls {
          display: flex;
          gap: 10px;
        }

        .toggle-btn, .export-btn {
          background-color: #005500;
          color: #00ff00;
          border: 1px solid #00ff00;
          padding: 5px 10px;
          border-radius: 3px;
          cursor: pointer;
          font-family: 'Courier New', monospace;
          font-size: 0.9em;
          transition: all 0.2s ease;
        }

        .toggle-btn:hover, .export-btn:hover {
          background-color: #007700;
          box-shadow: 0 0 5px rgba(0, 255, 0, 0.5);
        }

        .validation-errors {
          background-color: #2a1a1a;
          border: 1px solid #ff0000;
          border-radius: 5px;
          padding: 10px;
          margin-bottom: 15px;
        }

        .validation-errors h4 {
          color: #ff0000;
          margin: 0 0 10px 0;
          font-size: 1em;
        }

        .error-item {
          color: #ff6666;
          font-size: 0.9em;
          margin-bottom: 5px;
        }

        .config-sections {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .config-section {
          background-color: #0a0a0a;
          border: 1px solid rgba(0, 255, 0, 0.3);
          border-radius: 5px;
          padding: 15px;
        }

        .config-section h4 {
          color: #00ff00;
          margin: 0 0 15px 0;
          font-size: 1.1em;
          border-bottom: 1px solid rgba(0, 255, 0, 0.3);
          padding-bottom: 5px;
        }

        .agent-controls {
          display: flex;
          gap: 20px;
          margin-bottom: 15px;
        }

        .agent-list {
          flex: 1;
        }

        .agent-list label {
          display: block;
          margin-bottom: 10px;
          font-weight: bold;
          color: #00ff00;
        }

        .agent-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 5px 10px;
          margin-bottom: 5px;
          border-radius: 3px;
          border: 1px solid;
        }

        .agent-item.enabled {
          background-color: rgba(0, 255, 0, 0.1);
          border-color: #00ff00;
        }

        .agent-item.disabled {
          background-color: rgba(255, 0, 0, 0.1);
          border-color: #ff0000;
        }

        .toggle-agent-btn {
          background-color: #333;
          color: #00ff00;
          border: 1px solid #00ff00;
          padding: 2px 8px;
          border-radius: 3px;
          cursor: pointer;
          font-size: 0.8em;
          font-family: 'Courier New', monospace;
        }

        .toggle-agent-btn:hover {
          background-color: #555;
        }

        .agent-settings, .performance-controls, .sandbox-controls, .ui-controls, .trace-controls, .model-controls {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .sandbox-settings {
          margin-top: 10px;
          padding-left: 20px;
          border-left: 2px solid rgba(0, 255, 0, 0.3);
        }

        .config-section label {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #00ff00;
          font-size: 0.9em;
        }

        .config-section input[type="checkbox"] {
          width: auto;
          margin: 0;
        }

        .config-section input[type="number"], .config-section input[type="text"], .config-section select {
          background-color: #000;
          color: #00ff00;
          border: 1px solid #00ff00;
          padding: 5px 8px;
          border-radius: 3px;
          font-family: 'Courier New', monospace;
          font-size: 0.9em;
          width: 120px;
        }

        .config-section input[type="number"]:focus, .config-section input[type="text"]:focus, .config-section select:focus {
          outline: none;
          box-shadow: 0 0 5px rgba(0, 255, 0, 0.5);
        }

        .config-export {
          background-color: #0a0a0a;
          border: 1px solid rgba(0, 255, 0, 0.3);
          border-radius: 5px;
          padding: 15px;
          margin-top: 15px;
        }

        .config-export h4 {
          color: #00ff00;
          margin: 0 0 10px 0;
          font-size: 1em;
        }

        .export-controls {
          display: flex;
          gap: 10px;
          margin-bottom: 15px;
        }

        .export-btn, .reset-btn {
          background-color: #005500;
          color: #00ff00;
          border: 1px solid #00ff00;
          padding: 8px 15px;
          border-radius: 3px;
          cursor: pointer;
          font-family: 'Courier New', monospace;
          font-size: 0.9em;
          transition: all 0.2s ease;
        }

        .export-btn:hover, .reset-btn:hover {
          background-color: #007700;
          box-shadow: 0 0 5px rgba(0, 255, 0, 0.5);
        }

        .reset-btn {
          background-color: #550000;
          border-color: #ff0000;
          color: #ff0000;
        }

        .reset-btn:hover {
          background-color: #770000;
          box-shadow: 0 0 5px rgba(255, 0, 0, 0.5);
        }

        .config-json {
          background-color: #000;
          color: #00ff00;
          padding: 10px;
          border-radius: 3px;
          font-size: 0.8em;
          overflow-x: auto;
          white-space: pre-wrap;
          border: 1px solid rgba(0, 255, 0, 0.3);
        }
      `}</style>
    </div>
  );
};
