# IDE Error Logger - Capture All Console Errors

🐛 **Comprehensive error logging for BigDaddyG IDE**

---

## 🎯 What This Does

Captures and logs ALL JavaScript errors, warnings, and issues from the IDE browser console.

---

## 🚀 Quick Implementation

### Add to BigDaddyG-3Panel-Workspace.html

Add this script block to the `<head>` or before closing `</body>`:

```javascript
<script>
// ===== COMPREHENSIVE ERROR LOGGING SYSTEM =====

// Error storage
window.errorLog = [];

// Capture console errors
window.addEventListener('error', function(event) {
    const error = {
        type: 'ERROR',
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
        error: event.error ? event.error.toString() : null,
        stack: event.error ? event.error.stack : null,
        timestamp: new Date().toISOString(),
        url: window.location.href
    };
    
    window.errorLog.push(error);
    console.error('❌ ERROR CAPTURED:', error);
});

// Capture unhandled promise rejections
window.addEventListener('unhandledrejection', function(event) {
    const error = {
        type: 'PROMISE_REJECTION',
        reason: event.reason ? event.reason.toString() : 'Unknown',
        stack: event.reason && event.reason.stack ? event.reason.stack : null,
        timestamp: new Date().toISOString(),
        url: window.location.href
    };
    
    window.errorLog.push(error);
    console.error('❌ PROMISE REJECTION:', error);
});

// Capture console warnings
const originalWarn = console.warn;
console.warn = function(...args) {
    const error = {
        type: 'WARNING',
        message: args.join(' '),
        timestamp: new Date().toISOString(),
        url: window.location.href
    };
    
    window.errorLog.push(error);
    originalWarn.apply(console, args);
};

// Capture console errors
const originalError = console.error;
console.error = function(...args) {
    const error = {
        type: 'CONSOLE_ERROR',
        message: args.join(' '),
        timestamp: new Date().toISOString(),
        url: window.location.href
    };
    
    window.errorLog.push(error);
    originalError.apply(console, args);
};

// Function to get all errors
window.getAllErrors = function() {
    console.log('📊 Total Errors Captured:', window.errorLog.length);
    return window.errorLog;
};

// Function to download errors as JSON
window.downloadErrorLog = function() {
    const dataStr = JSON.stringify(window.errorLog, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ide-errors-' + new Date().toISOString().replace(/:/g, '-') + '.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    console.log('✅ Error log downloaded!');
};

// Function to clear errors
window.clearErrorLog = function() {
    window.errorLog = [];
    console.log('🗑️ Error log cleared!');
};

// Function to display errors summary
window.showErrorSummary = function() {
    const summary = {
        total: window.errorLog.length,
        byType: {}
    };
    
    window.errorLog.forEach(error => {
        summary.byType[error.type] = (summary.byType[error.type] || 0) + 1;
    });
    
    console.table(summary.byType);
    console.log('📊 Total Errors:', summary.total);
    return summary;
};

// Function to print all errors
window.printAllErrors = function() {
    console.log('📋 ALL CAPTURED ERRORS:');
    console.log(JSON.stringify(window.errorLog, null, 2));
    return window.errorLog;
};

console.log('✅ IDE Error Logger initialized!');
console.log('📝 Available commands:');
console.log('  - getAllErrors()      : Get all captured errors');
console.log('  - downloadErrorLog()  : Download errors as JSON');
console.log('  - clearErrorLog()     : Clear error log');
console.log('  - showErrorSummary()  : Show error summary');
console.log('  - printAllErrors()    : Print all errors');

</script>
```

---

## 🎮 Usage

### View All Errors
```javascript
getAllErrors()
```

### Download Error Log
```javascript
downloadErrorLog()
```

### Clear Errors
```javascript
clearErrorLog()
```

### Show Summary
```javascript
showErrorSummary()
```

### Print All Errors
```javascript
printAllErrors()
```

---

## 📊 What Gets Captured

- ✅ JavaScript errors
- ✅ Promise rejections
- ✅ Console warnings
- ✅ Console errors
- ✅ Line numbers and file names
- ✅ Stack traces
- ✅ Timestamps
- ✅ URLs

---

## 🔧 Auto-Save Errors

Add this to automatically save errors every 5 minutes:

```javascript
// Auto-save errors every 5 minutes
setInterval(function() {
    if (window.errorLog.length > 0) {
        console.log('💾 Auto-saving error log...');
        // You can send to server here or save to localStorage
        localStorage.setItem('ide_errors_backup', JSON.stringify(window.errorLog));
    }
}, 5 * 60 * 1000);
```

---

## 📤 Send Errors to Server

Add this to send errors to your backend:

```javascript
// Send errors to server
window.sendErrorsToServer = async function() {
    const url = 'http://localhost:3000/api/errors/log';
    
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                errors: window.errorLog,
                timestamp: new Date().toISOString(),
                url: window.location.href
            })
        });
        
        const data = await response.json();
        console.log('✅ Errors sent to server:', data);
        return data;
    } catch (error) {
        console.error('❌ Failed to send errors:', error);
        return null;
    }
};
```

---

## 🎯 Quick Implementation in Your IDE

1. Open `BigDaddyG-3Panel-Workspace.html`
2. Find `</body>` tag
3. Add the error logging script before `</body>`
4. Reload the IDE
5. Open console (F12)
6. Use the commands to view/download errors

---

## 📝 Example Output

```javascript
// Get summary
showErrorSummary()
// Output:
// ╔═══════════════════════╤═══════╗
// ║ (index)               │ Values║
// ╟═══════════════════════┼═══════╣
// ║ ERROR                 │ 45    ║
// ║ WARNING               │ 32    ║
// ║ CONSOLE_ERROR         │ 28    ║
// ║ PROMISE_REJECTION     │ 15    ║
// ╚═══════════════════════┧═══════╝
// 📊 Total Errors: 120
```

---

**This will capture ALL errors in your IDE!** 🐛
