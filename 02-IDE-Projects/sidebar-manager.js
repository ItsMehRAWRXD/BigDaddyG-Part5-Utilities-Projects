class SidebarManager {
    constructor() {
        this.currentPanel = 'explorer';
        this.init();
    }

    init() {
        this.bindEvents();
        this.showPanel('explorer');
    }

    bindEvents() {
        document.querySelectorAll('.sidebar-nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const panel = e.target.dataset.panel;
                this.showPanel(panel);
            });
        });
    }

    showPanel(panelName) {
        // Update nav buttons
        document.querySelectorAll('.sidebar-nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.panel === panelName);
        });

        // Update panels
        document.querySelectorAll('.sidebar-panel').forEach(panel => {
            panel.classList.toggle('active', panel.id === `${panelName}-panel`);
        });

        this.currentPanel = panelName;
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.sidebarManager = new SidebarManager();
});