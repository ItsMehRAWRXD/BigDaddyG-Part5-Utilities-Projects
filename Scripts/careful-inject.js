// CAREFUL injection - don't break anything
const fs = require('fs');

console.log('🔧 Careful injection of BigDaddyG engine...\n');

// Read the working original
let html = fs.readFileSync('FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html', 'utf8');

// Read just the engine code (not the whole standalone file)
const engineCode = fs.readFileSync('neuro-symphonic-workspace/bigdaddyg-engines.js', 'utf8');

// Find a safe injection point - right after <script> tag opens
const scriptTag = '<script>';
const scriptTagLine = html.indexOf(scriptTag);
if (scriptTagLine === -1) {
    console.error('Could not find script tag');
    process.exit(1);
}

const injectionPoint = html.indexOf('\n', scriptTagLine) + 1;

// Create the injection
const injection = `
        // ========================================
        // BIGDADDYG EMBEDDED ENGINE
        // (For offline/fallback use only)
        // ========================================
        
        ${engineCode}
        
        // Initialize
        const embeddedAI = new BigDaddyGEngine();
        console.log('[Embedded] BigDaddyG engine loaded');
        
`;

// Insert it
html = html.substring(0, injectionPoint) + injection + html.substring(injectionPoint);

console.log('✅ Engine injected at safe location');

// Now CAREFULLY modify sendToAgent to use embedded as fallback
// Find the exact error message line
const ollamaErrorLine = html.indexOf("addChatMessage('assistant', '❌ Ollama not connected");

if (ollamaErrorLine !== -1) {
    // Find the full if block
    const blockStart = html.lastIndexOf('if (!isOllamaConnected) {', ollamaErrorLine);
    const blockEnd = html.indexOf('return;\n            }', ollamaErrorLine) + 'return;\n            }'.length;
    
    const oldBlock = html.substring(blockStart, blockEnd);
    
    const newBlock = `if (!isOrchestraConnected) {
                // Use embedded AI as fallback
                addChatMessage('assistant', '🧠 Using embedded AI (Orchestra offline - start for full capabilities)');
                
                try {
                    const response = await embeddedAI.query(message, 'BigDaddyG:Latest');
                    addChatMessage('assistant', response);
                    queryCount++;
                } catch (error) {
                    addChatMessage('assistant', '❌ Error: ' + error.message);
                }
                
                document.getElementById('send-btn').disabled = false;
                document.getElementById('send-btn').textContent = 'Send';
                return;
            }`;
    
    html = html.substring(0, blockStart) + newBlock + html.substring(blockEnd);
    console.log('✅ Modified sendToAgent to use embedded fallback');
}

// Change Ollama references to Orchestra  
html = html.replace(/isOllamaConnected/g, 'isOrchestraConnected');
html = html.replace(/ollama-status/g, 'orchestra-status');
html = html.replace(/localhost:11434/g, 'localhost:11441');
html = html.replace(/api\/generate/g, 'v1/chat/completions');

console.log('✅ Changed Ollama → Orchestra');

// Fix the API call format
const oldFetchPattern = /body: JSON\.stringify\(\{[^}]*model: modelToUse,[^}]*prompt: finalPrompt,[^}]*stream: false,[^}]*options: \{[^}]*\}[^}]*\}\)/;

const newFetch = `body: JSON.stringify({
                        model: 'BigDaddyG:Latest',
                        messages: [
                            { role: 'system', content: systemPrompt },
                            { role: 'user', content: fullContext }
                        ],
                        temperature: modelParams.temperature,
                        max_tokens: modelParams.num_predict
                    })`;

if (html.match(oldFetchPattern)) {
    html = html.replace(oldFetchPattern, newFetch);
    console.log('✅ Updated API call format');
}

// Fix response parsing
html = html.replace(
    'const aiResponse = data.response;',
    'const aiResponse = data.choices ? data.choices[0].message.content : data.response;'
);

console.log('✅ Updated response parsing');

// Write the file
fs.writeFileSync('FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html', html);
fs.writeFileSync('C:\\Users\\HiH8e\\OneDrive\\Desktop\\FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html', html);

console.log('\n✅ DONE! File updated carefully');
console.log('\nRefresh your browser (F5) and test!');

