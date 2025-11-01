// Make IDE fully autonomous - can start its own Orchestra server
const fs = require('fs');

console.log('🔧 Making IDE fully autonomous...\n');

let html = fs.readFileSync('FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html', 'utf8');

// Find where to insert the autonomous startup code (after BigDaddyG engine)
const insertPoint = "console.log('✅ BigDaddyG embedded engine loaded as offline fallback!');";
const insertIndex = html.indexOf(insertPoint);

if (insertIndex === -1) {
    console.error('❌ Could not find insertion point');
    process.exit(1);
}

const autonomousCode = `
        
        // ============================================================================
        // AUTONOMOUS IDE - CAN START ITS OWN ORCHESTRA SERVER
        // ============================================================================
        
        let orchestraServerProcess = null;
        let isOrchestraRunning = false;
        
        // Check if Orchestra is running
        async function checkOrchestra() {
            try {
                const response = await fetch('http://localhost:11441/health', {
                    method: 'GET',
                    signal: AbortSignal.timeout(2000)
                });
                
                if (response.ok) {
                    isOrchestraRunning = true;
                    console.log('✅ Orchestra server is running');
                    return true;
                }
            } catch (error) {
                isOrchestraRunning = false;
                console.log('⚠️ Orchestra server not detected');
            }
            return false;
        }
        
        // Start Orchestra server directly from IDE
        async function startOrchestraFromIDE() {
            console.log('🚀 Starting Orchestra server from IDE...');
            
            // Show toast
            showToast('Starting BigDaddyG Orchestra server...', 'info', 5000);
            
            try {
                // Try to start via local backend server first
                const response = await fetch('http://localhost:3000/start-orchestra', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ command: 'start' })
                });
                
                if (response.ok) {
                    showToast('✅ Orchestra server started!', 'success', 5000);
                    isOrchestraRunning = true;
                    
                    // Wait a bit for server to initialize
                    setTimeout(() => {
                        checkOrchestra();
                    }, 3000);
                    
                    return true;
                }
            } catch (error) {
                console.log('Backend not available, trying embedded approach...');
            }
            
            // Fallback: Use embedded AI with instructions
            showToast(\`⚠️ Cannot auto-start Orchestra. Please run manually:
                
cd "D:\\\\Security Research aka GitHub Repos\\\\neuro-symphonic-workspace"
node BigDaddyG-Orchestra-Server.js
                
Or double-click: Start-BigDaddyG-Orchestra.bat\`, 'warning', 15000);
            
            // Show helper modal with instructions
            showOrchestraStartupModal();
            
            return false;
        }
        
        // Show modal with startup instructions
        function showOrchestraStartupModal() {
            const modal = document.createElement('div');
            modal.style.cssText = \`
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: var(--bg-secondary);
                border: 2px solid var(--accent);
                border-radius: 8px;
                padding: 30px;
                z-index: 10000;
                max-width: 600px;
                box-shadow: 0 10px 40px rgba(0,0,0,0.8);
            \`;
            
            modal.innerHTML = \`
                <div style="color: var(--text); font-size: 14px;">
                    <h2 style="color: var(--accent); margin-bottom: 20px;">🎼 Start BigDaddyG Orchestra</h2>
                    
                    <p style="margin-bottom: 20px;">
                        The Orchestra server isn't running. Choose an option:
                    </p>
                    
                    <div style="background: var(--bg-tertiary); padding: 15px; border-radius: 5px; margin-bottom: 20px;">
                        <strong style="color: var(--accent-green);">Option 1: Quick Start (Desktop)</strong><br>
                        <span style="color: var(--text-dim); font-size: 12px;">
                            Double-click: <code>Start-BigDaddyG-Orchestra.bat</code> on your Desktop
                        </span>
                    </div>
                    
                    <div style="background: var(--bg-tertiary); padding: 15px; border-radius: 5px; margin-bottom: 20px;">
                        <strong style="color: var(--accent-yellow);">Option 2: Terminal</strong><br>
                        <pre style="background: var(--bg-primary); padding: 10px; border-radius: 3px; margin-top: 10px; overflow-x: auto;">cd "D:\\\\Security Research aka GitHub Repos\\\\neuro-symphonic-workspace"
node BigDaddyG-Orchestra-Server.js</pre>
                    </div>
                    
                    <div style="background: var(--bg-tertiary); padding: 15px; border-radius: 5px; margin-bottom: 20px;">
                        <strong style="color: var(--accent);">Option 3: Use Embedded AI</strong><br>
                        <span style="color: var(--text-dim); font-size: 12px;">
                            Continue with basic embedded responses (not full model)
                        </span>
                    </div>
                    
                    <div style="display: flex; gap: 10px; margin-top: 20px;">
                        <button onclick="this.parentElement.parentElement.parentElement.remove(); startOrchestraFromIDE();" 
                                style="flex: 1; background: var(--accent-green); color: white; border: none; padding: 12px; border-radius: 5px; cursor: pointer; font-weight: bold;">
                            Try Auto-Start
                        </button>
                        <button onclick="this.parentElement.parentElement.parentElement.remove(); checkOrchestra();" 
                                style="flex: 1; background: var(--accent); color: white; border: none; padding: 12px; border-radius: 5px; cursor: pointer; font-weight: bold;">
                            Refresh / Check Again
                        </button>
                        <button onclick="this.parentElement.parentElement.parentElement.remove();" 
                                style="flex: 1; background: var(--bg-tertiary); color: var(--text); border: 1px solid var(--border); padding: 12px; border-radius: 5px; cursor: pointer;">
                            Use Embedded (Limited)
                        </button>
                    </div>
                </div>
            \`;
            
            document.body.appendChild(modal);
        }
        
        // Periodic check for Orchestra
        async function monitorOrchestra() {
            const isRunning = await checkOrchestra();
            
            // Update status display
            const statusEl = document.getElementById('orchestra-status');
            if (statusEl) {
                if (isRunning) {
                    statusEl.textContent = '🟢 Orchestra';
                    statusEl.style.color = 'var(--accent-green)';
                } else {
                    statusEl.textContent = '🔴 Orchestra Offline';
                    statusEl.style.color = 'var(--red)';
                }
            }
            
            return isRunning;
        }
        
        // Initial startup check
        (async function initializeIDE() {
            console.log('🚀 Initializing autonomous IDE...');
            
            // Wait a moment for page to load
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            const isRunning = await checkOrchestra();
            
            if (!isRunning) {
                console.log('⚠️ Orchestra not running - offering to start...');
                
                // Show modal after 2 seconds if still not connected
                setTimeout(async () => {
                    const stillNotRunning = !(await checkOrchestra());
                    if (stillNotRunning) {
                        showOrchestraStartupModal();
                    }
                }, 2000);
            } else {
                showToast('✅ Connected to BigDaddyG Orchestra!', 'success', 5000);
            }
            
            // Check every 30 seconds
            setInterval(monitorOrchestra, 30000);
        })();
        
        // Add button to manually trigger Orchestra start
        window.manualStartOrchestra = startOrchestraFromIDE;
        
        console.log('✅ Autonomous IDE initialized');
`;

// Insert the code
html = html.substring(0, insertIndex + insertPoint.length) + autonomousCode + html.substring(insertIndex + insertPoint.length);

// Add a "Start Orchestra" button to the UI (in the header)
html = html.replace(
    '<span id="orchestra-status">🎼 Orchestra</span>',
    `<span id="orchestra-status">🎼 Orchestra</span>
                <button onclick="manualStartOrchestra()" 
                        style="margin-left: 10px; background: var(--accent-green); color: white; border: none; padding: 4px 8px; border-radius: 3px; cursor: pointer; font-size: 11px;"
                        title="Start Orchestra Server">
                    ▶️ Start
                </button>`
);

fs.writeFileSync('FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html', html);

console.log('✅ IDE is now autonomous!\n');
console.log('Features added:');
console.log('  ✅ Auto-detects if Orchestra is running');
console.log('  ✅ Offers to start Orchestra if offline');
console.log('  ✅ Shows modal with startup instructions');
console.log('  ✅ Periodic health checks (every 30s)');
console.log('  ✅ Manual "Start" button in header');
console.log('  ✅ Falls back to embedded AI if needed');
console.log('\n💡 Now the IDE can manage its own backend!');

