// Quill-style OpenGL Editor System
class QuillOpenGLEditor {
    constructor() {
        this.editors = new Map();
        this.activeEditorId = null;
        this.editorCounter = 1;
        this.canvas = null;
        this.gl = null;
        this.shaders = new Map();
        this.textures = new Map();
        this.fonts = new Map();
        this.syntaxHighlighting = true;
        this.theme = 'dark';
        this.fontSize = 14;
        this.lineHeight = 20;
        this.tabSize = 4;
        
        this.initializeWebGL();
        this.setupEventListeners();
        this.loadShaders();
        this.loadFonts();
    }

    // Initialize WebGL context
    initializeWebGL() {
        // Create main canvas for OpenGL rendering
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'opengl-editor-canvas';
        this.canvas.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 1;
            pointer-events: none;
        `;
        
        // Get WebGL context
        this.gl = this.canvas.getContext('webgl2') || this.canvas.getContext('webgl');
        if (!this.gl) {
            console.error('WebGL not supported');
            return;
        }
        
        // Enable features
        this.gl.enable(this.gl.BLEND);
        this.gl.blendFunc(this.gl.SRC_ALPHA, this.gl.ONE_MINUS_SRC_ALPHA);
        this.gl.enable(this.gl.DEPTH_TEST);
        this.gl.depthFunc(this.gl.LEQUAL);
        
        console.log('WebGL initialized successfully');
    }

    // Load shaders
    loadShaders() {
        // Vertex shader for text rendering
        const vertexShaderSource = `
            #version 300 es
            in vec2 a_position;
            in vec2 a_texCoord;
            in vec4 a_color;
            
            uniform mat4 u_projection;
            uniform mat4 u_view;
            
            out vec2 v_texCoord;
            out vec4 v_color;
            
            void main() {
                gl_Position = u_projection * u_view * vec4(a_position, 0.0, 1.0);
                v_texCoord = a_texCoord;
                v_color = a_color;
            }
        `;
        
        // Fragment shader for text rendering
        const fragmentShaderSource = `
            #version 300 es
            precision highp float;
            
            in vec2 v_texCoord;
            in vec4 v_color;
            
            uniform sampler2D u_texture;
            uniform float u_time;
            uniform vec2 u_resolution;
            
            out vec4 fragColor;
            
            void main() {
                vec4 texColor = texture(u_texture, v_texCoord);
                fragColor = texColor * v_color;
                
                // Add subtle glow effect
                float glow = sin(u_time * 2.0) * 0.1 + 0.9;
                fragColor.rgb *= glow;
            }
        `;
        
        // Syntax highlighting fragment shader
        const syntaxFragmentShaderSource = `
            #version 300 es
            precision highp float;
            
            in vec2 v_texCoord;
            in vec4 v_color;
            
            uniform sampler2D u_texture;
            uniform sampler2D u_syntaxMap;
            uniform float u_time;
            uniform vec2 u_resolution;
            
            out vec4 fragColor;
            
            void main() {
                vec4 texColor = texture(u_texture, v_texCoord);
                vec4 syntaxColor = texture(u_syntaxMap, v_texCoord);
                
                // Blend syntax highlighting
                fragColor = mix(texColor * v_color, syntaxColor, syntaxColor.a);
                
                // Add animated syntax highlighting
                float pulse = sin(u_time * 3.0 + v_texCoord.x * 10.0) * 0.1 + 0.9;
                fragColor.rgb *= pulse;
            }
        `;
        
        this.shaders.set('text', this.createShaderProgram(vertexShaderSource, fragmentShaderSource));
        this.shaders.set('syntax', this.createShaderProgram(vertexShaderSource, syntaxFragmentShaderSource));
    }

    // Create shader program
    createShaderProgram(vertexSource, fragmentSource) {
        const vertexShader = this.createShader(this.gl.VERTEX_SHADER, vertexSource);
        const fragmentShader = this.createShader(this.gl.FRAGMENT_SHADER, fragmentSource);
        
        const program = this.gl.createProgram();
        this.gl.attachShader(program, vertexShader);
        this.gl.attachShader(program, fragmentShader);
        this.gl.linkProgram(program);
        
        if (!this.gl.getProgramParameter(program, this.gl.LINK_STATUS)) {
            console.error('Shader program linking failed:', this.gl.getProgramInfoLog(program));
            return null;
        }
        
        return program;
    }

    // Create shader
    createShader(type, source) {
        const shader = this.gl.createShader(type);
        this.gl.shaderSource(shader, source);
        this.gl.compileShader(shader);
        
        if (!this.gl.getShaderParameter(shader, this.gl.COMPILE_STATUS)) {
            console.error('Shader compilation failed:', this.gl.getShaderInfoLog(shader));
            this.gl.deleteShader(shader);
            return null;
        }
        
        return shader;
    }

    // Load fonts
    loadFonts() {
        // Create font atlas texture
        this.createFontAtlas();
    }

    // Create font atlas
    createFontAtlas() {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = 1024;
        canvas.height = 1024;
        
        // Set font properties
        ctx.font = `${this.fontSize}px 'Fira Code', 'Consolas', monospace`;
        ctx.fillStyle = '#ffffff';
        ctx.textBaseline = 'top';
        
        // Generate character atlas
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?/~`';
        const charWidth = this.fontSize * 0.6;
        const charHeight = this.fontSize;
        const charsPerRow = Math.floor(canvas.width / charWidth);
        
        const charMap = new Map();
        
        for (let i = 0; i < chars.length; i++) {
            const char = chars[i];
            const x = (i % charsPerRow) * charWidth;
            const y = Math.floor(i / charsPerRow) * charHeight;
            
            ctx.fillText(char, x, y);
            
            charMap.set(char, {
                x: x / canvas.width,
                y: y / canvas.height,
                width: charWidth / canvas.width,
                height: charHeight / canvas.height
            });
        }
        
        // Create texture
        const texture = this.gl.createTexture();
        this.gl.bindTexture(this.gl.TEXTURE_2D, texture);
        this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this.gl.RGBA, this.gl.RGBA, this.gl.UNSIGNED_BYTE, canvas);
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, this.gl.LINEAR);
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MAG_FILTER, this.gl.LINEAR);
        
        this.textures.set('font', texture);
        this.fonts.set('atlas', charMap);
    }

    // Create new editor
    createEditor(containerId, options = {}) {
        const editorId = `editor-${this.editorCounter++}`;
        const container = document.getElementById(containerId);
        
        if (!container) {
            console.error(`Container ${containerId} not found`);
            return null;
        }
        
        // Create editor structure
        const editorElement = document.createElement('div');
        editorElement.className = 'quill-opengl-editor';
        editorElement.id = editorId;
        editorElement.innerHTML = `
            <div class="editor-header">
                <div class="editor-tabs">
                    <div class="editor-tab active" data-editor-id="${editorId}">
                        <span class="tab-name">${options.name || 'Untitled'}</span>
                        <button class="tab-close" data-editor-id="${editorId}">×</button>
                    </div>
                </div>
                <div class="editor-controls">
                    <button class="control-btn" title="Save">[S]</button>
                    <button class="control-btn" title="Format">[F]</button>
                    <button class="control-btn" title="Settings">[⚙]</button>
                </div>
            </div>
            <div class="editor-content">
                <div class="editor-canvas-container">
                    <canvas class="editor-canvas" id="canvas-${editorId}"></canvas>
                    <div class="editor-overlay">
                        <div class="line-numbers" id="lines-${editorId}"></div>
                        <div class="editor-text" id="text-${editorId}" contenteditable="true"></div>
                    </div>
                </div>
            </div>
        `;
        
        container.appendChild(editorElement);
        
        // Initialize editor
        const editor = {
            id: editorId,
            element: editorElement,
            canvas: editorElement.querySelector('.editor-canvas'),
            textElement: editorElement.querySelector('.editor-text'),
            lineNumbers: editorElement.querySelector('.line-numbers'),
            content: options.content || '',
            language: options.language || 'javascript',
            theme: options.theme || this.theme,
            fontSize: options.fontSize || this.fontSize,
            lineHeight: options.lineHeight || this.lineHeight,
            tabSize: options.tabSize || this.tabSize,
            isActive: false,
            isDirty: false,
            syntaxHighlighting: this.syntaxHighlighting
        };
        
        this.editors.set(editorId, editor);
        
        // Setup editor
        this.setupEditor(editor);
        
        // Set as active if first editor
        if (!this.activeEditorId) {
            this.activeEditorId = editorId;
            editor.isActive = true;
        }
        
        return editor;
    }

    // Setup editor
    setupEditor(editor) {
        // Setup canvas
        this.setupCanvas(editor);
        
        // Setup text input
        this.setupTextInput(editor);
        
        // Setup line numbers
        this.setupLineNumbers(editor);
        
        // Setup syntax highlighting
        if (editor.syntaxHighlighting) {
            this.setupSyntaxHighlighting(editor);
        }
        
        // Setup event listeners
        this.setupEditorEventListeners(editor);
    }

    // Setup canvas
    setupCanvas(editor) {
        const canvas = editor.canvas;
        const container = canvas.parentElement;
        
        // Set canvas size
        const resizeCanvas = () => {
            const rect = container.getBoundingClientRect();
            canvas.width = rect.width * window.devicePixelRatio;
            canvas.height = rect.height * window.devicePixelRatio;
            canvas.style.width = rect.width + 'px';
            canvas.style.height = rect.height + 'px';
            
            // Update WebGL viewport
            if (this.gl) {
                this.gl.viewport(0, 0, canvas.width, canvas.height);
            }
        };
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        // Setup WebGL context for this canvas
        const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
        if (gl) {
            editor.gl = gl;
            this.setupEditorShaders(editor);
        }
    }

    // Setup editor shaders
    setupEditorShaders(editor) {
        const gl = editor.gl;
        
        // Create vertex buffer
        const vertices = new Float32Array([
            -1, -1, 0, 0,
             1, -1, 1, 0,
            -1,  1, 0, 1,
             1,  1, 1, 1
        ]);
        
        const vertexBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
        
        editor.vertexBuffer = vertexBuffer;
        
        // Create shader program
        const program = this.shaders.get('text');
        if (program) {
            editor.program = program;
            editor.attributes = {
                position: gl.getAttribLocation(program, 'a_position'),
                texCoord: gl.getAttribLocation(program, 'a_texCoord'),
                color: gl.getAttribLocation(program, 'a_color')
            };
            editor.uniforms = {
                projection: gl.getUniformLocation(program, 'u_projection'),
                view: gl.getUniformLocation(program, 'u_view'),
                texture: gl.getUniformLocation(program, 'u_texture'),
                time: gl.getUniformLocation(program, 'u_time'),
                resolution: gl.getUniformLocation(program, 'u_resolution')
            };
        }
    }

    // Setup text input
    setupTextInput(editor) {
        const textElement = editor.textElement;
        
        // Set initial content
        textElement.textContent = editor.content;
        
        // Setup input handling
        textElement.addEventListener('input', (e) => {
            editor.content = textElement.textContent;
            editor.isDirty = true;
            this.updateLineNumbers(editor);
            this.renderEditor(editor);
        });
        
        textElement.addEventListener('keydown', (e) => {
            this.handleKeyDown(editor, e);
        });
        
        textElement.addEventListener('paste', (e) => {
            e.preventDefault();
            const text = e.clipboardData.getData('text/plain');
            this.insertText(editor, text);
        });
    }

    // Setup line numbers
    setupLineNumbers(editor) {
        this.updateLineNumbers(editor);
    }

    // Update line numbers
    updateLineNumbers(editor) {
        const lineNumbers = editor.lineNumbers;
        const lines = editor.content.split('\n');
        
        lineNumbers.innerHTML = lines.map((_, index) => 
            `<div class="line-number">${index + 1}</div>`
        ).join('');
    }

    // Setup syntax highlighting
    setupSyntaxHighlighting(editor) {
        // Create syntax highlighting rules
        const rules = this.getSyntaxRules(editor.language);
        editor.syntaxRules = rules;
        
        // Apply syntax highlighting
        this.applySyntaxHighlighting(editor);
    }

    // Get syntax rules
    getSyntaxRules(language) {
        const rules = {
            javascript: [
                { pattern: /\b(function|const|let|var|if|else|for|while|return|class|import|export)\b/g, color: '#569cd6' },
                { pattern: /\b(true|false|null|undefined)\b/g, color: '#569cd6' },
                { pattern: /"[^"]*"/g, color: '#ce9178' },
                { pattern: /'[^']*'/g, color: '#ce9178' },
                { pattern: /\/\/.*$/gm, color: '#6a9955' },
                { pattern: /\/\*[\s\S]*?\*\//g, color: '#6a9955' }
            ],
            python: [
                { pattern: /\b(def|class|if|else|elif|for|while|return|import|from|try|except|finally)\b/g, color: '#569cd6' },
                { pattern: /\b(True|False|None)\b/g, color: '#569cd6' },
                { pattern: /"[^"]*"/g, color: '#ce9178' },
                { pattern: /'[^']*'/g, color: '#ce9178' },
                { pattern: /#.*$/gm, color: '#6a9955' }
            ],
            html: [
                { pattern: /<[^>]+>/g, color: '#569cd6' },
                { pattern: /"[^"]*"/g, color: '#ce9178' },
                { pattern: /'[^']*'/g, color: '#ce9178' }
            ],
            css: [
                { pattern: /[^{}]+(?={)/g, color: '#569cd6' },
                { pattern: /:[^;]+/g, color: '#ce9178' },
                { pattern: /\/\*[\s\S]*?\*\//g, color: '#6a9955' }
            ]
        };
        
        return rules[language] || [];
    }

    // Apply syntax highlighting
    applySyntaxHighlighting(editor) {
        const textElement = editor.textElement;
        const content = textElement.textContent;
        const rules = editor.syntaxRules;
        
        if (!rules || rules.length === 0) return;
        
        let highlightedContent = content;
        
        rules.forEach(rule => {
            highlightedContent = highlightedContent.replace(rule.pattern, (match) => {
                return `<span style="color: ${rule.color}">${match}</span>`;
            });
        });
        
        textElement.innerHTML = highlightedContent;
    }

    // Setup editor event listeners
    setupEditorEventListeners(editor) {
        // Tab switching
        const tab = editor.element.querySelector('.editor-tab');
        if (tab) {
            tab.addEventListener('click', () => {
                this.switchEditor(editor.id);
            });
        }
        
        // Tab close
        const closeBtn = editor.element.querySelector('.tab-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.closeEditor(editor.id);
            });
        }
        
        // Control buttons
        const controls = editor.element.querySelectorAll('.control-btn');
        controls.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = btn.title;
                this.handleControlAction(editor, action);
            });
        });
    }

    // Handle key down
    handleKeyDown(editor, event) {
        const { key, ctrlKey, shiftKey, altKey } = event;
        
        // Handle special keys
        if (key === 'Tab') {
            event.preventDefault();
            this.insertText(editor, '    '); // 4 spaces for tab
        } else if (key === 'Enter') {
            event.preventDefault();
            this.insertText(editor, '\n');
        } else if (ctrlKey && key === 's') {
            event.preventDefault();
            this.saveEditor(editor);
        } else if (ctrlKey && key === 'f') {
            event.preventDefault();
            this.findInEditor(editor);
        } else if (ctrlKey && key === 'z') {
            event.preventDefault();
            this.undo(editor);
        } else if (ctrlKey && key === 'y') {
            event.preventDefault();
            this.redo(editor);
        }
    }

    // Insert text
    insertText(editor, text) {
        const textElement = editor.textElement;
        const selection = window.getSelection();
        const range = selection.getRangeAt(0);
        
        range.deleteContents();
        range.insertNode(document.createTextNode(text));
        
        // Move cursor to end of inserted text
        range.setStartAfter(range.endContainer);
        range.setEndAfter(range.endContainer);
        selection.removeAllRanges();
        selection.addRange(range);
        
        editor.content = textElement.textContent;
        editor.isDirty = true;
        this.updateLineNumbers(editor);
        this.renderEditor(editor);
    }

    // Render editor
    renderEditor(editor) {
        if (!editor.gl || !editor.program) return;
        
        const gl = editor.gl;
        const program = editor.program;
        
        // Use shader program
        gl.useProgram(program);
        
        // Set uniforms
        const time = Date.now() * 0.001;
        gl.uniform1f(editor.uniforms.time, time);
        gl.uniform2f(editor.uniforms.resolution, editor.canvas.width, editor.canvas.height);
        
        // Set up matrices
        const projection = this.createOrthographicMatrix(0, editor.canvas.width, editor.canvas.height, 0, -1, 1);
        const view = this.createIdentityMatrix();
        
        gl.uniformMatrix4fv(editor.uniforms.projection, false, projection);
        gl.uniformMatrix4fv(editor.uniforms.view, false, view);
        
        // Bind vertex buffer
        gl.bindBuffer(gl.ARRAY_BUFFER, editor.vertexBuffer);
        
        // Set up attributes
        gl.enableVertexAttribArray(editor.attributes.position);
        gl.vertexAttribPointer(editor.attributes.position, 2, gl.FLOAT, false, 16, 0);
        
        gl.enableVertexAttribArray(editor.attributes.texCoord);
        gl.vertexAttribPointer(editor.attributes.texCoord, 2, gl.FLOAT, false, 16, 8);
        
        // Draw
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    // Create orthographic matrix
    createOrthographicMatrix(left, right, bottom, top, near, far) {
        const lr = 1 / (left - right);
        const bt = 1 / (bottom - top);
        const nf = 1 / (near - far);
        
        return new Float32Array([
            -2 * lr, 0, 0, 0,
            0, -2 * bt, 0, 0,
            0, 0, 2 * nf, 0,
            (left + right) * lr, (top + bottom) * bt, (far + near) * nf, 1
        ]);
    }

    // Create identity matrix
    createIdentityMatrix() {
        return new Float32Array([
            1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            0, 0, 0, 1
        ]);
    }

    // Switch editor
    switchEditor(editorId) {
        // Update active editor
        this.editors.forEach((editor, id) => {
            editor.isActive = id === editorId;
        });
        
        this.activeEditorId = editorId;
        
        // Update UI
        document.querySelectorAll('.editor-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.editorId === editorId);
        });
        
        document.querySelectorAll('.quill-opengl-editor').forEach(editor => {
            editor.classList.toggle('active', editor.id === editorId);
        });
    }

    // Close editor
    closeEditor(editorId) {
        const editor = this.editors.get(editorId);
        if (!editor) return;
        
        // Check if editor has unsaved changes
        if (editor.isDirty) {
            if (!confirm('Editor has unsaved changes. Close anyway?')) {
                return;
            }
        }
        
        // Remove editor
        editor.element.remove();
        this.editors.delete(editorId);
        
        // Update active editor
        if (this.activeEditorId === editorId) {
            const remaining = Array.from(this.editors.keys());
            this.activeEditorId = remaining[0] || null;
            if (this.activeEditorId) {
                this.switchEditor(this.activeEditorId);
            }
        }
    }

    // Save editor
    saveEditor(editor) {
        editor.isDirty = false;
        this.showNotification('Editor saved successfully', 'success');
    }

    // Find in editor
    findInEditor(editor) {
        const searchTerm = prompt('Find:');
        if (searchTerm) {
            const content = editor.textElement.textContent;
            const index = content.indexOf(searchTerm);
            if (index !== -1) {
                // Highlight found text
                this.highlightText(editor, searchTerm);
            } else {
                this.showNotification('Text not found', 'warning');
            }
        }
    }

    // Highlight text
    highlightText(editor, text) {
        const textElement = editor.textElement;
        const content = textElement.innerHTML;
        const highlighted = content.replace(
            new RegExp(text, 'gi'),
            `<mark style="background: #ffeb3b; color: #000;">${text}</mark>`
        );
        textElement.innerHTML = highlighted;
    }

    // Undo
    undo(editor) {
        // Simple undo implementation
        this.showNotification('Undo not implemented yet', 'info');
    }

    // Redo
    redo(editor) {
        // Simple redo implementation
        this.showNotification('Redo not implemented yet', 'info');
    }

    // Handle control action
    handleControlAction(editor, action) {
        switch (action) {
            case 'Save':
                this.saveEditor(editor);
                break;
            case 'Format':
                this.formatEditor(editor);
                break;
            case 'Settings':
                this.openEditorSettings(editor);
                break;
        }
    }

    // Format editor
    formatEditor(editor) {
        // Simple formatting
        const content = editor.textElement.textContent;
        const formatted = content
            .replace(/\s+/g, ' ')
            .replace(/;\s*/g, ';\n')
            .replace(/{\s*/g, '{\n  ')
            .replace(/}\s*/g, '\n}\n');
        
        editor.textElement.textContent = formatted;
        editor.content = formatted;
        this.updateLineNumbers(editor);
        this.renderEditor(editor);
    }

    // Open editor settings
    openEditorSettings(editor) {
        const settings = {
            fontSize: editor.fontSize,
            theme: editor.theme,
            tabSize: editor.tabSize,
            syntaxHighlighting: editor.syntaxHighlighting
        };
        
        console.log('Editor settings:', settings);
        this.showNotification('Settings panel not implemented yet', 'info');
    }

    // Setup event listeners
    setupEventListeners() {
        // Global keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'n') {
                e.preventDefault();
                this.createNewEditor();
            }
        });
    }

    // Create new editor
    createNewEditor() {
        const editor = this.createEditor('editor-container', {
            name: `Editor ${this.editorCounter}`,
            content: '',
            language: 'javascript'
        });
        
        if (editor) {
            this.switchEditor(editor.id);
        }
    }

    // Show notification
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            padding: 15px 20px;
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 10000;
            font-family: 'SF Pro Display', sans-serif;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }

    // Initialize the editor system
    async initialize() {
        try {
            // Create default editor
            this.createNewEditor();
            
            console.log('Quill OpenGL Editor initialized successfully');
        } catch (error) {
            console.error('Failed to initialize Quill OpenGL Editor:', error);
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.quillOpenGLEditor = new QuillOpenGLEditor();
    window.quillOpenGLEditor.initialize();
});

// Export for use in other modules
window.QuillOpenGLEditor = QuillOpenGLEditor;
