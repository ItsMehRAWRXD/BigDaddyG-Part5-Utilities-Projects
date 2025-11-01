// IDE Integration layer
// IDE integration loaded

// Check if server is running
async function checkServerHealth() {
    try {
        const response = await fetch('/health');
        if (response.ok) {
            // Server is running
            return true;
        }
    } catch (error) {
        // Server not running
        return false;
    }
}

// Auto-start server if needed
checkServerHealth();