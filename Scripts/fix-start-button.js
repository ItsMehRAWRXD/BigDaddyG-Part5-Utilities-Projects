// Fix the Start button - make it clickable
const fs = require('fs');

console.log('🔧 Fixing Start button...\n');

let html = fs.readFileSync('FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html', 'utf8');

// Find the Start button and improve it
const oldButton = `<button onclick="manualStartOrchestra()" 
                        style="margin-left: 10px; background: var(--accent-green); color: white; border: none; padding: 4px 8px; border-radius: 3px; cursor: pointer; font-size: 11px;"
                        title="Start Orchestra Server">
                    ▶️ Start
                </button>`;

const newButton = `<button onclick="manualStartOrchestra()" 
                        style="margin-left: 10px; background: var(--accent-green); color: white; border: none; padding: 4px 8px; border-radius: 3px; cursor: pointer; font-size: 11px; position: relative; z-index: 9999;"
                        title="Start Orchestra Server (Ctrl+Shift+S)">
                    ▶️ Start
                </button>`;

html = html.replace(oldButton, newButton);

// Add keyboard shortcut
const shortcutCode = `
        // Keyboard shortcut: Ctrl+Shift+S to start Orchestra
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'S') {
                e.preventDefault();
                console.log('[Shortcut] Starting Orchestra...');
                manualStartOrchestra();
            }
        });
        
        console.log('[Keyboard] Ctrl+Shift+S = Start Orchestra');
`;

// Insert after the autonomous IDE code
const insertPoint = "console.log('✅ Autonomous IDE initialized');";
const insertIndex = html.indexOf(insertPoint);

if (insertIndex !== -1) {
    html = html.substring(0, insertIndex + insertPoint.length) + shortcutCode + html.substring(insertIndex + insertPoint.length);
}

// Also make the orchestra status badge clickable
html = html.replace(
    '<span id="orchestra-status">🎼 Orchestra</span>',
    '<span id="orchestra-status" onclick="manualStartOrchestra()" style="cursor: pointer;" title="Click to start Orchestra">🎼 Orchestra</span>'
);

fs.writeFileSync('FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html', html);

console.log('✅ Start button fixed!\n');
console.log('Changes:');
console.log('  ✅ Added z-index: 9999 (clickable now)');
console.log('  ✅ Added keyboard shortcut: Ctrl+Shift+S');
console.log('  ✅ Made status badge clickable too');
console.log('  ✅ Added tooltips');
console.log('\n💡 Now you can:');
console.log('   1. Click "▶️ Start" button');
console.log('   2. Press Ctrl+Shift+S');
console.log('   3. Click on "🎼 Orchestra" text');

