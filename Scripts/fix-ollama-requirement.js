// Remove Ollama requirement - make embedded BigDaddyG the default
const fs = require('fs');

console.log('🔧 Removing Ollama requirement...');

let html = fs.readFileSync('FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html', 'utf8');

// 1. Change default connection status to assume embedded mode
html = html.replace(
    "let isOllamaConnected = false;",
    "let isOllamaConnected = false; // Using embedded BigDaddyG by default"
);

// 2. Change the AI status display to show embedded mode by default
html = html.replace(
    '<span id="ollama-status">⚪ AI</span>',
    '<span id="ollama-status">🧠 Embedded AI</span>'
);

// 3. Remove or modify the startup Ollama check to not show error
// Find the checkOllama function and make it silent
const oldCheck = `async function checkOllama() {
            try {
                const response = await fetch('http://localhost:11434/api/tags', {
                    method: 'GET',
                    signal: AbortSignal.timeout(2000)
                });
                
                if (response.ok) {
                    const data = await response.json();
                    isOllamaConnected = true;
                    document.getElementById('ollama-status').textContent = '🟢 Ollama';
                    document.getElementById('ollama-status').style.color = 'var(--accent-green)';
                    showToast('Connected to Ollama! Models: ' + data.models.map(m => m.name).join(', '), 'success', 8000);
                    console.log('✅ Ollama connected:', data.models.map(m => m.name));
                    
                    // Refresh model list
                    const modelSelect = document.getElementById('model-select');
                    data.models.forEach(model => {
                        if (!Array.from(modelSelect.options).find(opt => opt.value === model.name)) {
                            const option = document.createElement('option');
                            option.value = model.name;
                            option.textContent = model.name;
                            modelSelect.appendChild(option);
                        }
                    });
                } else {
                    throw new Error('Not OK');
                }
            } catch (error) {
                isOllamaConnected = false;
                document.getElementById('ollama-status').textContent = '⚪ AI';
                document.getElementById('ollama-status').style.color = 'var(--text-dim)';
                console.warn('⚠️ Ollama not detected - using embedded BigDaddyG as fallback');
            }
        }`;

const newCheck = `async function checkOllama() {
            try {
                const response = await fetch('http://localhost:11434/api/tags', {
                    method: 'GET',
                    signal: AbortSignal.timeout(2000)
                });
                
                if (response.ok) {
                    const data = await response.json();
                    isOllamaConnected = true;
                    document.getElementById('ollama-status').textContent = '🟢 Ollama';
                    document.getElementById('ollama-status').style.color = 'var(--accent-green)';
                    showToast('Connected to Ollama! Switching to Ollama models. Models: ' + data.models.map(m => m.name).join(', '), 'success', 8000);
                    console.log('✅ Ollama connected:', data.models.map(m => m.name));
                    
                    // Refresh model list
                    const modelSelect = document.getElementById('model-select');
                    data.models.forEach(model => {
                        if (!Array.from(modelSelect.options).find(opt => opt.value === model.name)) {
                            const option = document.createElement('option');
                            option.value = model.name;
                            option.textContent = model.name;
                            modelSelect.appendChild(option);
                        }
                    });
                } else {
                    throw new Error('Not OK');
                }
            } catch (error) {
                isOllamaConnected = false;
                document.getElementById('ollama-status').textContent = '🧠 Embedded AI';
                document.getElementById('ollama-status').style.color = 'var(--accent-green)';
                showToast('Using embedded BigDaddyG AI (offline mode) - No server required! 🚀', 'success', 6000);
                console.log('✅ Embedded BigDaddyG engine ready (Ollama optional)');
            }
        }`;

if (html.includes(oldCheck)) {
    html = html.replace(oldCheck, newCheck);
    console.log('✅ Modified checkOllama function');
} else {
    console.log('⚠️ Could not find exact checkOllama function - looking for alternative...');
    
    // Alternative: Just change the error message
    html = html.replace(
        "console.warn('⚠️ Ollama not detected - using embedded BigDaddyG as fallback');",
        "console.log('✅ Using embedded BigDaddyG (Ollama optional)');"
    );
}

// 4. Add a welcome message showing embedded mode
html = html.replace(
    "console.log('✅ BigDaddyG embedded engine loaded as offline fallback!');",
    `console.log('✅ BigDaddyG embedded engine loaded as offline fallback!');
        
        // Show friendly startup message
        setTimeout(() => {
            if (!isOllamaConnected) {
                showToast('🧠 Embedded BigDaddyG AI Active - No server needed! Just start chatting.', 'success', 8000);
            }
        }, 1000);`
);

fs.writeFileSync('FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html', html);

console.log('✅ Fixed! Ollama is now OPTIONAL');
console.log('📁 Updated: FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html');
console.log('');
console.log('🎯 Changes:');
console.log('  ✅ AI status shows "🧠 Embedded AI" by default');
console.log('  ✅ No error message about Ollama');
console.log('  ✅ Shows success message about embedded mode');
console.log('  ✅ Ollama is optional (connects if available)');
console.log('');
console.log('💡 Now you can use it WITHOUT Ollama running!');

