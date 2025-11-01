// Simple fix for button issues
const fs = require('fs');

console.log('Fixing button issues...\n');

let html = fs.readFileSync('FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html', 'utf8');

// 1. Ensure sendToAgent exists
if (!html.includes('async function sendToAgent()')) {
    console.log('ERROR: sendToAgent function missing!');
    process.exit(1);
}
console.log('OK: sendToAgent exists');

// 2. Ensure manualStartOrchestra is bound to window
if (!html.includes('window.manualStartOrchestra')) {
    console.log('FIXING: Adding window.manualStartOrchestra binding');
    
    const binding = '\n        window.manualStartOrchestra = startOrchestraFromIDE;\n        ';
    const insertAt = html.indexOf("console.log('✅ Autonomous IDE initialized');");
    
    if (insertAt !== -1) {
        html = html.substring(0, insertAt) + binding + html.substring(insertAt);
        console.log('FIXED: window.manualStartOrchestra added');
    }
} else {
    console.log('OK: window.manualStartOrchestra bound');
}

// 3. Make ALL buttons have high z-index
html = html.replace(/button {/g, 'button { position: relative; z-index: 1000; ');

// 4. Ensure cursor pointer on buttons
if (!html.includes('button { cursor: pointer;')) {
    html = html.replace('button {', 'button { cursor: pointer !important; ');
}

fs.writeFileSync('FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html', html);
fs.writeFileSync('C:\\Users\\HiH8e\\OneDrive\\Desktop\\FIXED-CURSOR-CLONE-WITH-BIGDADDYG.html', html);

console.log('\nDONE! Fixed:');
console.log('  - Window binding for manualStartOrchestra');
console.log('  - Button z-index');
console.log('  - Cursor pointer');
console.log('\nRefresh the IDE (F5) and try again!');

