class Sidebar {
    constructor(ide) {
        this.ide = ide;
        this.isVisible = true;
        this.width = 300;
        this.minWidth = 200;
        this.maxWidth = 600;
        this.activeView = 'explorer';
        this.views = new Map();
        this.container = null;
    }

    render() {
        if (this.container) return this.container;
        
        this.container = document.createElement('div');
        this.container.className = 'sidebar';
        this.container.style.width = this.width + 'px';
        this.container.innerHTML = `
            <div class="sidebar-content"></div>
            <div class="sidebar-resize-handle"></div>
        `;

        this.attachResizeListener();
        return this.container;
    }

    registerView(id, title, component) {
        this.views.set(id, { title, component });
    }

    showView(id) {
        const view = this.views.get(id);
        if (!view) return;

        // Wait for container to be rendered
        if (!this.container) {
            setTimeout(() => this.showView(id), 100);
            return;
        }

        this.activeView = id;
        const content = this.container.querySelector('.sidebar-content');
        if (!content) {
            setTimeout(() => this.showView(id), 100);
            return;
        }
        content.innerHTML = '';
        
        if (view.component.render) {
            content.appendChild(view.component.render());
        } else if (view.component.container) {
            content.appendChild(view.component.container);
        }

        this.ide.emit('sidebar-view-changed', id);
    }

    toggle() {
        this.isVisible = !this.isVisible;
        this.container.style.display = this.isVisible ? 'flex' : 'none';
        this.ide.emit('sidebar-toggled', this.isVisible);
    }

    show() {
        this.isVisible = true;
        this.container.style.display = 'flex';
    }

    hide() {
        this.isVisible = false;
        this.container.style.display = 'none';
    }

    setWidth(width) {
        this.width = Math.max(this.minWidth, Math.min(this.maxWidth, width));
        this.container.style.width = this.width + 'px';
        this.ide.emit('sidebar-resized', this.width);
    }

    attachResizeListener() {
        // Defer to ensure handle is in DOM
        setTimeout(() => {
            const handle = this.container.querySelector('.sidebar-resize-handle');
            if (!handle) {
                console.warn('Sidebar resize handle not found');
                return;
            }
            
            let isResizing = false;
            let startX = 0;
            let startWidth = 0;

            handle.onmousedown = (e) => {
                isResizing = true;
                startX = e.clientX;
                startWidth = this.width;
                document.body.style.cursor = 'ew-resize';
                document.body.style.userSelect = 'none';
                e.preventDefault();
                console.log('Started resizing sidebar');
            };

            document.onmousemove = (e) => {
                if (!isResizing) return;
                e.preventDefault();
                const delta = e.clientX - startX;
                this.setWidth(startWidth + delta);
            };

            document.onmouseup = () => {
                if (isResizing) {
                    isResizing = false;
                    document.body.style.cursor = '';
                    document.body.style.userSelect = '';
                    localStorage.setItem('sidebar-width', this.width);
                    console.log('Stopped resizing sidebar, saved width:', this.width);
                }
            };
        }, 200);
    }
}

if (typeof module !== 'undefined') module.exports = Sidebar;

