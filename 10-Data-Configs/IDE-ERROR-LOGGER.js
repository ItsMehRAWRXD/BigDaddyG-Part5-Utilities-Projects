// IDE Error Logger - Copy this into your HTML file
// Add this script block to BigDaddyG-3Panel-Workspace.html before </body>

// Error storage
window.errorLog = [];

// Capture errors
window.addEventListener('error', function(event) {
    window.errorLog.push({
        type: 'ERROR',
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        timestamp: new Date().toISOString()
    });
});

// Console functions
window.getAllErrors = () => window.errorLog;
window.downloadErrorLog = () => {
    const data = JSON.stringify(window.errorLog, null, 2);
    const blob = new Blob([data], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'errors-' + Date.now() + '.json';
    a.click();
};
window.printAllErrors = () => console.log(JSON.stringify(window.errorLog, null, 2));

console.log('Error logger ready! Use: getAllErrors(), downloadErrorLog(), printAllErrors()');
