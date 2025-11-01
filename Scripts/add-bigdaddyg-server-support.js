// Add support for your BigDaddyG model server (port 11441)
const fs = require('fs');

console.log('🔧 Adding BigDaddyG model server support...');

let html = fs.readFileSync('FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html', 'utf8');

// Add a check for BigDaddyG model server on port 11441
const newFunction = `
        // ============================================================================
        // BIGDADDYG MODEL SERVER CHECK (PORT 11441)
        // ============================================================================
        
        let isBigDaddyGServerConnected = false;
        
        async function checkBigDaddyGServer() {
            try {
                const response = await fetch('http://localhost:11441/health', {
                    method: 'GET',
                    signal: AbortSignal.timeout(2000)
                });
                
                if (response.ok) {
                    isBigDaddyGServerConnected = true;
                    document.getElementById('ollama-status').textContent = '🧠 BigDaddyG Server';
                    document.getElementById('ollama-status').style.color = 'var(--accent-green)';
                    showToast('Connected to BigDaddyG Model Server (port 11441)! Using REAL 4.7GB model 🚀', 'success', 8000);
                    console.log('✅ BigDaddyG server connected on port 11441');
                    return true;
                } else {
                    throw new Error('Not OK');
                }
            } catch (error) {
                isBigDaddyGServerConnected = false;
                console.log('BigDaddyG server not running on port 11441');
                return false;
            }
        }
        
        // Query the BigDaddyG model server
        async function queryBigDaddyGServer(prompt, model = 'BigDaddyG:Latest') {
            console.log('[BigDaddyG Server] Querying REAL model:', model);
            
            const response = await fetch('http://localhost:11441/v1/chat/completions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    model: model,
                    messages: [
                        { role: 'system', content: 'You are BigDaddyG, a powerful AI assistant.' },
                        { role: 'user', content: prompt }
                    ],
                    temperature: modelParams.temperature || 0.7,
                    max_tokens: modelParams.num_predict || 2048
                })
            });
            
            if (!response.ok) {
                throw new Error(\`BigDaddyG server error: \${response.statusText}\`);
            }
            
            const data = await response.json();
            
            return {
                response: data.choices[0].message.content,
                model: model,
                done: true,
                total_duration: 0,
                eval_count: data.usage?.total_tokens || 0
            };
        }
`;

// Insert this after the embedded BigDaddyG engine
const insertAfter = "console.log('✅ BigDaddyG embedded engine loaded as offline fallback!');";
const insertIndex = html.indexOf(insertAfter);

if (insertIndex !== -1) {
    html = html.substring(0, insertIndex + insertAfter.length) + 
           newFunction + 
           html.substring(insertIndex + insertAfter.length);
    console.log('✅ Added BigDaddyG server check functions');
} else {
    console.error('❌ Could not find insertion point');
    process.exit(1);
}

// Modify the startup to check BOTH Ollama AND BigDaddyG server
const oldStartup = `// Check Ollama on startup
        checkOllama();
        setInterval(checkOllama, 30000); // Re-check every 30s`;

const newStartup = `// Check both Ollama and BigDaddyG server on startup
        (async () => {
            const bgServerConnected = await checkBigDaddyGServer();
            if (!bgServerConnected) {
                await checkOllama();
            }
        })();
        
        // Re-check every 30s
        setInterval(async () => {
            const bgServerConnected = await checkBigDaddyGServer();
            if (!bgServerConnected) {
                await checkOllama();
            }
        }, 30000);`;

html = html.replace(oldStartup, newStartup);

// Modify sendToAgent to check BigDaddyG server FIRST
const oldCheck = `if (!isOllamaConnected) {
                // Use embedded BigDaddyG instead of failing!
                addChatMessage('assistant', '🧠 Ollama offline - using embedded BigDaddyG engine');`;

const newCheck = `if (!isOllamaConnected && !isBigDaddyGServerConnected) {
                // Use embedded BigDaddyG templates as last resort
                addChatMessage('assistant', '🧠 Using embedded BigDaddyG engine (templates only - start model server for REAL AI)');`;

html = html.replace(oldCheck, newCheck);

// Add a check to use BigDaddyG server if available
const ollamaCall = `// Call Ollama with user-tuned parameters
                if (thinkingEnabled) addThoughtStep(\`🚀 Sending request to \${modelToUse}...\`, 'thinking');`;

const newCall = `// Check if BigDaddyG server is available first
                if (isBigDaddyGServerConnected) {
                    if (thinkingEnabled) addThoughtStep('🧠 Using BigDaddyG Model Server (REAL 4.7GB model)', 'thinking');
                    
                    // Map to BigDaddyG models
                    const bgModel = aiMode === 'coder' || aiMode === 'composer' ? 'BigDaddyG:Code' :
                                   aiMode === 'debug' ? 'BigDaddyG:Debug' :
                                   'BigDaddyG:Latest';
                    
                    const bgResult = await queryBigDaddyGServer(finalPrompt, bgModel);
                    
                    if (thinkingEnabled) {
                        addThoughtStep(\`✅ Response from \${bgResult.model}\`, 'complete');
                        addThoughtStep(\`📊 Generated \${bgResult.eval_count} tokens\`, 'complete');
                        hideThoughtDisplay();
                    }
                    
                    addChatMessage('assistant', bgResult.response);
                    
                    conversationHistory.push({
                        role: 'assistant',
                        content: bgResult.response
                    });
                    
                    queryCount++;
                    tokenCount += bgResult.eval_count;
                    document.getElementById('query-count').textContent = queryCount;
                    document.getElementById('token-count').textContent = \`\${tokenCount.toLocaleString()} tokens\`;
                    document.getElementById('send-btn').disabled = false;
                    document.getElementById('send-btn').textContent = 'Send';
                    document.getElementById('agent-status').textContent = aiMode + ' mode (BigDaddyG Server)';
                    
                    return;
                }
                
                // Call Ollama with user-tuned parameters
                if (thinkingEnabled) addThoughtStep(\`🚀 Sending request to \${modelToUse}...\`, 'thinking');`;

html = html.replace(ollamaCall, newCall);

fs.writeFileSync('FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html', html);

console.log('✅ BigDaddyG server support added!');
console.log('📁 Updated: FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html');
console.log('');
console.log('🎯 Now checks in this order:');
console.log('  1. BigDaddyG Model Server (port 11441) - REAL 4.7GB model');
console.log('  2. Ollama (port 11434) - Your Ollama models');
console.log('  3. Embedded templates - Last resort fallback');
console.log('');
console.log('💡 Start your bigdaddyg-model-server.js for REAL AI!');

