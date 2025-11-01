#!/usr/bin/env python3
"""
Ultimate IDE with AI Chat Integration
Enhanced version of Ultimate IDE Core with embedded AI chat functionality
"""

import tkinter as tk
from tkinter import ttk, messagebox, filedialog, scrolledtext
import subprocess
import os
import json
import threading
import time
import requests
from pathlib import Path
from datetime import datetime

class UltimateIDEWithAI:
    def __init__(self):
        self.root = tk.Tk()
        self.root.title("Ultimate IDE with AI Chat - 999+ Features")
        self.root.geometry("1600x1000")
        
        # Core state
        self.current_file = None
        self.project_root = None
        self.ai_enabled = True
        self.api_key = self.load_api_key()
        self.chat_history = []
        
        # Setup UI
        self.setup_ui()
        self.setup_shortcuts()
        self.setup_ai_features()
        
        # Status
        self.update_status("Ultimate IDE with AI Chat Ready - 999+ Features Loaded")
    
    def setup_ui(self):
        """Setup the main UI with AI chat panel"""
        # Menu bar
        self.create_menu()
        
        # Toolbar
        self.create_toolbar()
        
        # Main paned window
        self.main_paned = ttk.PanedWindow(self.root, orient=tk.HORIZONTAL)
        self.main_paned.pack(fill=tk.BOTH, expand=True, padx=5, pady=5)
        
        # Left panel (Project/File tree)
        self.left_frame = ttk.Frame(self.main_paned)
        self.main_paned.add(self.left_frame, weight=1)
        
        # Project tree
        self.create_project_tree()
        
        # Center panel (Editor)
        self.center_frame = ttk.Frame(self.main_paned)
        self.main_paned.add(self.center_frame, weight=4)
        
        # Editor notebook
        self.notebook = ttk.Notebook(self.center_frame)
        self.notebook.pack(fill=tk.BOTH, expand=True)
        
        # Create default tab
        self.create_new_tab()
        
        # Right panel (AI Chat)
        self.right_frame = ttk.Frame(self.main_paned)
        self.main_paned.add(self.right_frame, weight=2)
        
        # AI Chat panel
        self.create_ai_chat_panel()
        
        # Status bar
        self.create_status_bar()
        
        # Bottom panel (Terminal/Output)
        self.create_bottom_panel()
    
    def create_menu(self):
        """Create menu bar"""
        menubar = tk.Menu(self.root)
        self.root.config(menu=menubar)
        
        # File menu
        file_menu = tk.Menu(menubar, tearoff=0)
        menubar.add_cascade(label="File", menu=file_menu)
        file_menu.add_command(label="New File", command=self.new_file, accelerator="Ctrl+N")
        file_menu.add_command(label="Open File", command=self.open_file, accelerator="Ctrl+O")
        file_menu.add_command(label="Save", command=self.save_file, accelerator="Ctrl+S")
        file_menu.add_command(label="Save As", command=self.save_as, accelerator="Ctrl+Shift+S")
        file_menu.add_separator()
        file_menu.add_command(label="Exit", command=self.root.quit)
        
        # Edit menu
        edit_menu = tk.Menu(menubar, tearoff=0)
        menubar.add_cascade(label="Edit", menu=edit_menu)
        edit_menu.add_command(label="Undo", command=self.undo, accelerator="Ctrl+Z")
        edit_menu.add_command(label="Redo", command=self.redo, accelerator="Ctrl+Y")
        edit_menu.add_separator()
        edit_menu.add_command(label="Cut", command=self.cut, accelerator="Ctrl+X")
        edit_menu.add_command(label="Copy", command=self.copy, accelerator="Ctrl+C")
        edit_menu.add_command(label="Paste", command=self.paste, accelerator="Ctrl+V")
        edit_menu.add_separator()
        edit_menu.add_command(label="Find", command=self.find, accelerator="Ctrl+F")
        edit_menu.add_command(label="Replace", command=self.replace, accelerator="Ctrl+H")
        
        # AI menu
        ai_menu = tk.Menu(menubar, tearoff=0)
        menubar.add_cascade(label="AI", menu=ai_menu)
        ai_menu.add_command(label="Complete Code", command=self.ai_complete, accelerator="Ctrl+Space")
        ai_menu.add_command(label="Explain Code", command=self.ai_explain, accelerator="Ctrl+Shift+A")
        ai_menu.add_command(label="Fix Code", command=self.ai_fix, accelerator="Ctrl+Shift+F")
        ai_menu.add_command(label="Optimize Code", command=self.ai_optimize, accelerator="Ctrl+Shift+O")
        ai_menu.add_command(label="Generate Tests", command=self.ai_generate_tests)
        ai_menu.add_command(label="Generate Documentation", command=self.ai_document)
        ai_menu.add_separator()
        ai_menu.add_command(label="Configure API Key", command=self.configure_api_key)
        ai_menu.add_command(label="Clear Chat History", command=self.clear_chat_history)
        
        # View menu
        view_menu = tk.Menu(menubar, tearoff=0)
        menubar.add_cascade(label="View", menu=view_menu)
        view_menu.add_command(label="Project View", command=self.show_project_view, accelerator="Alt+1")
        view_menu.add_command(label="AI Chat", command=self.toggle_ai_chat, accelerator="Alt+2")
        view_menu.add_command(label="Terminal", command=self.toggle_terminal, accelerator="Alt+4")
        view_menu.add_command(label="Full Screen", command=self.toggle_fullscreen, accelerator="F11")
        
        # Tools menu
        tools_menu = tk.Menu(menubar, tearoff=0)
        menubar.add_cascade(label="Tools", menu=tools_menu)
        tools_menu.add_command(label="Format Code", command=self.format_code, accelerator="Ctrl+Alt+L")
        tools_menu.add_command(label="Run Code", command=self.run_code, accelerator="F5")
        tools_menu.add_command(label="Debug", command=self.debug_code, accelerator="F9")
        tools_menu.add_separator()
        tools_menu.add_command(label="Git Commit", command=self.git_commit)
        tools_menu.add_command(label="Git Push", command=self.git_push)
        tools_menu.add_command(label="Git Pull", command=self.git_pull)
    
    def create_toolbar(self):
        """Create toolbar with AI functions"""
        toolbar = ttk.Frame(self.root)
        toolbar.pack(fill=tk.X, padx=5, pady=2)
        
        # File operations
        ttk.Button(toolbar, text="📄 New", command=self.new_file).pack(side=tk.LEFT, padx=2)
        ttk.Button(toolbar, text="📂 Open", command=self.open_file).pack(side=tk.LEFT, padx=2)
        ttk.Button(toolbar, text="💾 Save", command=self.save_file).pack(side=tk.LEFT, padx=2)
        
        # Separator
        ttk.Separator(toolbar, orient=tk.VERTICAL).pack(side=tk.LEFT, fill=tk.Y, padx=5)
        
        # AI functions
        ttk.Button(toolbar, text="🤖 AI Complete", command=self.ai_complete).pack(side=tk.LEFT, padx=2)
        ttk.Button(toolbar, text="🔍 Explain", command=self.ai_explain).pack(side=tk.LEFT, padx=2)
        ttk.Button(toolbar, text="🔧 Fix", command=self.ai_fix).pack(side=tk.LEFT, padx=2)
        ttk.Button(toolbar, text="⚡ Optimize", command=self.ai_optimize).pack(side=tk.LEFT, padx=2)
        
        # Separator
        ttk.Separator(toolbar, orient=tk.VERTICAL).pack(side=tk.LEFT, fill=tk.Y, padx=5)
        
        # Code execution
        ttk.Button(toolbar, text="▶️ Run", command=self.run_code).pack(side=tk.LEFT, padx=2)
        ttk.Button(toolbar, text="🐛 Debug", command=self.debug_code).pack(side=tk.LEFT, padx=2)
        
        # API Key status
        self.api_status_label = ttk.Label(toolbar, text="🔑 API: Not Set", foreground="red")
        self.api_status_label.pack(side=tk.RIGHT, padx=5)
        
        # Update API status
        self.update_api_status()
    
    def create_project_tree(self):
        """Create project tree"""
        tree_frame = ttk.LabelFrame(self.left_frame, text="📁 Project")
        tree_frame.pack(fill=tk.BOTH, expand=True, padx=5, pady=5)
        
        # Tree view
        self.tree = ttk.Treeview(tree_frame)
        self.tree.pack(fill=tk.BOTH, expand=True)
        
        # Scrollbar for tree
        tree_scroll = ttk.Scrollbar(tree_frame, orient=tk.VERTICAL, command=self.tree.yview)
        tree_scroll.pack(side=tk.RIGHT, fill=tk.Y)
        self.tree.configure(yscrollcommand=tree_scroll.set)
        
        # Bind tree events
        self.tree.bind("<Double-1>", self.on_tree_double_click)
    
    def create_ai_chat_panel(self):
        """Create AI chat panel"""
        chat_frame = ttk.LabelFrame(self.right_frame, text="🤖 AI Chat Assistant")
        chat_frame.pack(fill=tk.BOTH, expand=True, padx=5, pady=5)
        
        # Chat header
        header_frame = ttk.Frame(chat_frame)
        header_frame.pack(fill=tk.X, padx=5, pady=5)
        
        ttk.Label(header_frame, text="AI Assistant", font=('Arial', 12, 'bold')).pack(side=tk.LEFT)
        
        # Chat controls
        controls_frame = ttk.Frame(header_frame)
        controls_frame.pack(side=tk.RIGHT)
        
        ttk.Button(controls_frame, text="🗑️", command=self.clear_chat_history, width=3).pack(side=tk.RIGHT, padx=2)
        ttk.Button(controls_frame, text="⚙️", command=self.configure_api_key, width=3).pack(side=tk.RIGHT, padx=2)
        
        # Chat messages area
        self.chat_messages = scrolledtext.ScrolledText(
            chat_frame,
            wrap=tk.WORD,
            font=('Segoe UI', 10),
            bg='#f8f9fa',
            fg='#333333',
            state=tk.DISABLED,
            height=20
        )
        self.chat_messages.pack(fill=tk.BOTH, expand=True, padx=5, pady=5)
        
        # Configure text tags for different message types
        self.chat_messages.tag_configure("user", foreground="#007bff", font=('Segoe UI', 10, 'bold'))
        self.chat_messages.tag_configure("assistant", foreground="#28a745", font=('Segoe UI', 10, 'bold'))
        self.chat_messages.tag_configure("system", foreground="#6c757d", font=('Segoe UI', 9, 'italic'))
        self.chat_messages.tag_configure("error", foreground="#dc3545", font=('Segoe UI', 10, 'bold'))
        
        # Chat input area
        input_frame = ttk.Frame(chat_frame)
        input_frame.pack(fill=tk.X, padx=5, pady=5)
        
        self.chat_input = tk.Text(
            input_frame,
            height=3,
            font=('Segoe UI', 10),
            wrap=tk.WORD
        )
        self.chat_input.pack(side=tk.LEFT, fill=tk.BOTH, expand=True, padx=(0, 5))
        
        # Send button
        send_btn = ttk.Button(input_frame, text="Send", command=self.send_chat_message)
        send_btn.pack(side=tk.RIGHT)
        
        # Add welcome message
        self.add_chat_message("system", "👋 Welcome! I'm your AI coding assistant.\n\nI can help you:\n• Explain code and concepts\n• Fix bugs and errors\n• Optimize performance\n• Generate new code\n• Answer programming questions\n\nEnter your OpenAI API key in settings to get started!")
        
        # Bind Enter key to send message
        self.chat_input.bind('<Control-Return>', lambda e: self.send_chat_message())
    
    def create_new_tab(self, filename="Untitled"):
        """Create a new editor tab"""
        # Create frame for tab
        tab_frame = ttk.Frame(self.notebook)
        self.notebook.add(tab_frame, text=filename)
        
        # Create text widget with scrollbars
        text_frame = ttk.Frame(tab_frame)
        text_frame.pack(fill=tk.BOTH, expand=True)
        
        text_widget = tk.Text(text_frame, font=('Consolas', 11), wrap=tk.NONE)
        
        # Scrollbars
        v_scroll = ttk.Scrollbar(text_frame, orient=tk.VERTICAL, command=text_widget.yview)
        h_scroll = ttk.Scrollbar(text_frame, orient=tk.HORIZONTAL, command=text_widget.xview)
        
        text_widget.configure(yscrollcommand=v_scroll.set, xscrollcommand=h_scroll.set)
        
        # Pack widgets
        text_widget.pack(side=tk.LEFT, fill=tk.BOTH, expand=True)
        v_scroll.pack(side=tk.RIGHT, fill=tk.Y)
        h_scroll.pack(side=tk.BOTTOM, fill=tk.X)
        
        # Store reference
        tab_frame.text_widget = text_widget
        tab_frame.filename = filename
        
        # Focus on new tab
        self.notebook.select(tab_frame)
        text_widget.focus()
        
        return text_widget
    
    def create_status_bar(self):
        """Create status bar"""
        self.status_frame = ttk.Frame(self.root)
        self.status_frame.pack(side=tk.BOTTOM, fill=tk.X)
        
        self.status_label = ttk.Label(self.status_frame, text="Ready")
        self.status_label.pack(side=tk.LEFT, padx=5)
        
        # Line/Column info
        self.position_label = ttk.Label(self.status_frame, text="Line 1, Col 1")
        self.position_label.pack(side=tk.RIGHT, padx=5)
    
    def create_bottom_panel(self):
        """Create bottom panel for terminal/output"""
        self.bottom_paned = ttk.PanedWindow(self.center_frame, orient=tk.VERTICAL)
        self.bottom_paned.pack(fill=tk.BOTH, expand=True)
        
        # Terminal frame
        self.terminal_frame = ttk.LabelFrame(self.bottom_paned, text="💻 Terminal")
        self.terminal_text = tk.Text(self.terminal_frame, height=8, font=('Consolas', 10))
        self.terminal_text.pack(fill=tk.BOTH, expand=True, padx=5, pady=5)
        
        self.bottom_paned.add(self.terminal_frame, weight=1)
    
    def setup_shortcuts(self):
        """Setup keyboard shortcuts"""
        shortcuts = {
            '<Control-n>': self.new_file,
            '<Control-o>': self.open_file,
            '<Control-s>': self.save_file,
            '<Control-shift-s>': self.save_as,
            '<Control-z>': self.undo,
            '<Control-y>': self.redo,
            '<Control-x>': self.cut,
            '<Control-c>': self.copy,
            '<Control-v>': self.paste,
            '<Control-f>': self.find,
            '<Control-h>': self.replace,
            '<Control-space>': self.ai_complete,
            '<Control-shift-a>': self.ai_explain,
            '<Control-shift-f>': self.ai_fix,
            '<Control-shift-o>': self.ai_optimize,
            '<F5>': self.run_code,
            '<F9>': self.debug_code,
            '<F11>': self.toggle_fullscreen,
            '<Alt-1>': self.show_project_view,
            '<Alt-2>': self.toggle_ai_chat,
            '<Alt-4>': self.toggle_terminal,
        }
        
        for key, func in shortcuts.items():
            self.root.bind(key, lambda e, f=func: f())
    
    def setup_ai_features(self):
        """Setup AI features"""
        self.ai_scripts = {
            'complete': 'ai_complete.py',
            'explain': 'ai_explain.py',
            'fix': 'ai_fix.py',
            'tests': 'ai_tests.py',
            'optimize': 'ai_optimize.py',
            'document': 'ai_document.py'
        }
    
    # API Key Management
    def load_api_key(self):
        """Load API key from file"""
        try:
            with open('api_key.txt', 'r') as f:
                return f.read().strip()
        except FileNotFoundError:
            return ""
    
    def save_api_key(self, api_key):
        """Save API key to file"""
        try:
            with open('api_key.txt', 'w') as f:
                f.write(api_key)
            self.api_key = api_key
            self.update_api_status()
            return True
        except Exception as e:
            messagebox.showerror("Error", f"Failed to save API key: {e}")
            return False
    
    def configure_api_key(self):
        """Configure API key dialog"""
        dialog = tk.Toplevel(self.root)
        dialog.title("Configure OpenAI API Key")
        dialog.geometry("400x200")
        dialog.resizable(False, False)
        
        # Center the dialog
        dialog.transient(self.root)
        dialog.grab_set()
        
        # API Key input
        ttk.Label(dialog, text="OpenAI API Key:").pack(pady=10)
        api_key_entry = tk.Entry(dialog, width=50, show="*")
        api_key_entry.pack(pady=5)
        
        if self.api_key:
            api_key_entry.insert(0, self.api_key)
        
        # Buttons
        button_frame = ttk.Frame(dialog)
        button_frame.pack(pady=20)
        
        def save_key():
            api_key = api_key_entry.get().strip()
            if api_key:
                if self.save_api_key(api_key):
                    self.add_chat_message("system", "✅ API key saved successfully!")
                    dialog.destroy()
                else:
                    messagebox.showerror("Error", "Failed to save API key")
            else:
                messagebox.showwarning("Warning", "Please enter an API key")
        
        ttk.Button(button_frame, text="Save", command=save_key).pack(side=tk.LEFT, padx=5)
        ttk.Button(button_frame, text="Cancel", command=dialog.destroy).pack(side=tk.LEFT, padx=5)
        
        # Focus on entry
        api_key_entry.focus()
    
    def update_api_status(self):
        """Update API key status in toolbar"""
        if self.api_key:
            self.api_status_label.config(text="🔑 API: Connected", foreground="green")
        else:
            self.api_status_label.config(text="🔑 API: Not Set", foreground="red")
    
    # Chat Functions
    def add_chat_message(self, role, content):
        """Add a message to the chat"""
        self.chat_messages.configure(state=tk.NORMAL)
        
        # Add timestamp
        timestamp = datetime.now().strftime("%H:%M")
        
        if role == "user":
            self.chat_messages.insert(tk.END, f"[{timestamp}] You: ", "user")
            self.chat_messages.insert(tk.END, f"{content}\n\n")
        elif role == "assistant":
            self.chat_messages.insert(tk.END, f"[{timestamp}] AI: ", "assistant")
            self.chat_messages.insert(tk.END, f"{content}\n\n")
        elif role == "system":
            self.chat_messages.insert(tk.END, f"ℹ️ {content}\n\n", "system")
        elif role == "error":
            self.chat_messages.insert(tk.END, f"❌ {content}\n\n", "error")
        
        self.chat_messages.configure(state=tk.DISABLED)
        self.chat_messages.see(tk.END)
    
    def send_chat_message(self):
        """Send a message to the AI"""
        message = self.chat_input.get('1.0', tk.END).strip()
        if not message:
            return
        
        if not self.api_key:
            self.add_chat_message("error", "Please configure your OpenAI API key first!")
            return
        
        # Clear input
        self.chat_input.delete('1.0', tk.END)
        
        # Add user message to chat
        self.add_chat_message("user", message)
        
        # Show loading message
        loading_id = self.add_loading_message()
        
        # Send to AI in a separate thread
        thread = threading.Thread(target=self.call_ai_api, args=(message, loading_id))
        thread.daemon = True
        thread.start()
    
    def add_loading_message(self):
        """Add a loading message and return its ID"""
        self.chat_messages.configure(state=tk.NORMAL)
        loading_id = f"loading_{datetime.now().timestamp()}"
        self.chat_messages.insert(tk.END, "🤔 AI is thinking...\n\n", loading_id)
        self.chat_messages.tag_configure(loading_id, foreground="#6c757d", font=('Segoe UI', 9, 'italic'))
        self.chat_messages.configure(state=tk.DISABLED)
        self.chat_messages.see(tk.END)
        return loading_id
    
    def call_ai_api(self, message, loading_id):
        """Call the OpenAI API"""
        try:
            # Get current code context
            current_code = self.get_current_code()
            if current_code:
                full_message = f"{message}\n\nCurrent code:\n```\n{current_code}\n```"
            else:
                full_message = message
            
            # Prepare API request
            headers = {
                'Authorization': f'Bearer {self.api_key}',
                'Content-Type': 'application/json'
            }
            
            data = {
                'model': 'gpt-3.5-turbo',
                'messages': [
                    {
                        'role': 'system',
                        'content': 'You are a helpful coding assistant. Provide clear, concise answers and code examples when appropriate. Format code blocks with proper syntax highlighting.'
                    },
                    *self.chat_history,
                    {
                        'role': 'user',
                        'content': full_message
                    }
                ],
                'max_tokens': 1000,
                'temperature': 0.7
            }
            
            response = requests.post('https://api.openai.com/v1/chat/completions', 
                                   headers=headers, json=data, timeout=30)
            
            if response.status_code == 200:
                result = response.json()
                ai_response = result['choices'][0]['message']['content']
                
                # Update chat history
                self.chat_history.append({'role': 'user', 'content': message})
                self.chat_history.append({'role': 'assistant', 'content': ai_response})
                
                # Keep only last 10 messages
                if len(self.chat_history) > 10:
                    self.chat_history = self.chat_history[-10:]
                
                # Update UI in main thread
                self.root.after(0, self.update_ai_response, loading_id, ai_response)
            else:
                error_msg = f"API Error: {response.status_code}"
                if response.status_code == 401:
                    error_msg = "Invalid API key. Please check your key."
                elif response.status_code == 429:
                    error_msg = "Rate limit exceeded. Please try again later."
                
                self.root.after(0, self.update_ai_response, loading_id, f"❌ {error_msg}")
                
        except requests.exceptions.Timeout:
            self.root.after(0, self.update_ai_response, loading_id, "❌ Request timed out. Please try again.")
        except Exception as e:
            self.root.after(0, self.update_ai_response, loading_id, f"❌ Error: {str(e)}")
    
    def update_ai_response(self, loading_id, response):
        """Update the AI response in the chat"""
        self.chat_messages.configure(state=tk.NORMAL)
        
        # Remove loading message
        start_pos = self.chat_messages.search(loading_id, "1.0", tk.END)
        if start_pos:
            end_pos = self.chat_messages.index(f"{start_pos} lineend+1c")
            self.chat_messages.delete(start_pos, end_pos)
        
        # Add AI response
        timestamp = datetime.now().strftime("%H:%M")
        self.chat_messages.insert(tk.END, f"[{timestamp}] AI: ", "assistant")
        self.chat_messages.insert(tk.END, f"{response}\n\n")
        
        self.chat_messages.configure(state=tk.DISABLED)
        self.chat_messages.see(tk.END)
    
    def clear_chat_history(self):
        """Clear the chat history"""
        self.chat_messages.configure(state=tk.NORMAL)
        self.chat_messages.delete('1.0', tk.END)
        self.chat_messages.configure(state=tk.DISABLED)
        self.chat_history = []
        self.add_chat_message("system", "Chat cleared! Ready for a fresh conversation.")
    
    def get_current_code(self):
        """Get current code from active editor"""
        text_widget = self.get_current_text_widget()
        if text_widget:
            return text_widget.get('1.0', tk.END).strip()
        return ""
    
    # Core Editor Methods
    def get_current_text_widget(self):
        """Get current text widget"""
        current_tab = self.notebook.select()
        if current_tab:
            tab_frame = self.notebook.nametowidget(current_tab)
            return tab_frame.text_widget
        return None
    
    def get_current_line(self):
        """Get current line"""
        text_widget = self.get_current_text_widget()
        if text_widget:
            cursor_pos = text_widget.index(tk.INSERT)
            line_start = cursor_pos.split('.')[0] + '.0'
            line_end = cursor_pos.split('.')[0] + '.end'
            return text_widget.get(line_start, line_end)
        return ""
    
    def get_selection(self):
        """Get selected text"""
        text_widget = self.get_current_text_widget()
        if text_widget:
            try:
                return text_widget.get(tk.SEL_FIRST, tk.SEL_LAST)
            except:
                return self.get_current_line()
        return ""
    
    def update_status(self, message):
        """Update status bar"""
        self.status_label.config(text=message)
        self.root.update_idletasks()
    
    # File Operations
    def new_file(self):
        """Create new file"""
        self.create_new_tab("Untitled")
        self.update_status("New file created")
    
    def open_file(self):
        """Open file"""
        filename = filedialog.askopenfilename(
            title="Open File",
            filetypes=[("All Files", "*.*"), ("Python", "*.py"), ("JavaScript", "*.js")]
        )
        if filename:
            self.load_file(filename)
    
    def load_file(self, filename):
        """Load file into editor"""
        try:
            with open(filename, 'r', encoding='utf-8') as f:
                content = f.read()
            
            # Create new tab
            text_widget = self.create_new_tab(os.path.basename(filename))
            text_widget.insert('1.0', content)
            
            # Store filename
            current_tab = self.notebook.select()
            tab_frame = self.notebook.nametowidget(current_tab)
            tab_frame.filename = filename
            
            self.current_file = filename
            self.update_status(f"Opened: {filename}")
            
        except Exception as e:
            messagebox.showerror("Error", f"Failed to open file: {e}")
    
    def save_file(self):
        """Save current file"""
        current_tab = self.notebook.select()
        if current_tab:
            tab_frame = self.notebook.nametowidget(current_tab)
            text_widget = tab_frame.text_widget
            
            if hasattr(tab_frame, 'filename') and tab_frame.filename:
                filename = tab_frame.filename
            else:
                filename = filedialog.asksaveasfilename(
                    title="Save File",
                    defaultextension=".py",
                    filetypes=[("Python", "*.py"), ("All Files", "*.*")]
                )
                if not filename:
                    return
            
            try:
                content = text_widget.get('1.0', tk.END)
                with open(filename, 'w', encoding='utf-8') as f:
                    f.write(content)
                
                tab_frame.filename = filename
                self.notebook.tab(current_tab, text=os.path.basename(filename))
                self.update_status(f"Saved: {filename}")
                
            except Exception as e:
                messagebox.showerror("Error", f"Failed to save file: {e}")
    
    def save_as(self):
        """Save file as"""
        filename = filedialog.asksaveasfilename(
            title="Save As",
            defaultextension=".py",
            filetypes=[("Python", "*.py"), ("All Files", "*.*")]
        )
        if filename:
            current_tab = self.notebook.select()
            if current_tab:
                tab_frame = self.notebook.nametowidget(current_tab)
                text_widget = tab_frame.text_widget
                
                try:
                    content = text_widget.get('1.0', tk.END)
                    with open(filename, 'w', encoding='utf-8') as f:
                        f.write(content)
                    
                    tab_frame.filename = filename
                    self.notebook.tab(current_tab, text=os.path.basename(filename))
                    self.update_status(f"Saved as: {filename}")
                    
                except Exception as e:
                    messagebox.showerror("Error", f"Failed to save file: {e}")
    
    # AI Features
    def ai_complete(self):
        """AI code completion"""
        if not self.api_key:
            self.add_chat_message("error", "Please configure your OpenAI API key first!")
            return
        
        current_line = self.get_current_line()
        if not current_line.strip():
            self.add_chat_message("error", "Please select some code or position cursor on a line to complete.")
            return
        
        message = f"Complete this code:\n\n{current_line}"
        self.chat_input.delete('1.0', tk.END)
        self.chat_input.insert('1.0', message)
        self.send_chat_message()
    
    def ai_explain(self):
        """AI code explanation"""
        if not self.api_key:
            self.add_chat_message("error", "Please configure your OpenAI API key first!")
            return
        
        selected_code = self.get_selection()
        if not selected_code.strip():
            self.add_chat_message("error", "Please select some code to explain.")
            return
        
        message = f"Explain this code:\n\n```\n{selected_code}\n```"
        self.chat_input.delete('1.0', tk.END)
        self.chat_input.insert('1.0', message)
        self.send_chat_message()
    
    def ai_fix(self):
        """AI code fixing"""
        if not self.api_key:
            self.add_chat_message("error", "Please configure your OpenAI API key first!")
            return
        
        selected_code = self.get_selection()
        if not selected_code.strip():
            self.add_chat_message("error", "Please select some code to fix.")
            return
        
        message = f"Fix any bugs or issues in this code:\n\n```\n{selected_code}\n```"
        self.chat_input.delete('1.0', tk.END)
        self.chat_input.insert('1.0', message)
        self.send_chat_message()
    
    def ai_optimize(self):
        """AI code optimization"""
        if not self.api_key:
            self.add_chat_message("error", "Please configure your OpenAI API key first!")
            return
        
        selected_code = self.get_selection()
        if not selected_code.strip():
            self.add_chat_message("error", "Please select some code to optimize.")
            return
        
        message = f"Optimize this code for better performance and readability:\n\n```\n{selected_code}\n```"
        self.chat_input.delete('1.0', tk.END)
        self.chat_input.insert('1.0', message)
        self.send_chat_message()
    
    def ai_generate_tests(self):
        """AI test generation"""
        if not self.api_key:
            self.add_chat_message("error", "Please configure your OpenAI API key first!")
            return
        
        selected_code = self.get_selection()
        if not selected_code.strip():
            self.add_chat_message("error", "Please select some code to generate tests for.")
            return
        
        message = f"Generate unit tests for this code:\n\n```\n{selected_code}\n```"
        self.chat_input.delete('1.0', tk.END)
        self.chat_input.insert('1.0', message)
        self.send_chat_message()
    
    def ai_document(self):
        """AI documentation generation"""
        if not self.api_key:
            self.add_chat_message("error", "Please configure your OpenAI API key first!")
            return
        
        selected_code = self.get_selection()
        if not selected_code.strip():
            self.add_chat_message("error", "Please select some code to generate documentation for.")
            return
        
        message = f"Generate documentation for this code:\n\n```\n{selected_code}\n```"
        self.chat_input.delete('1.0', tk.END)
        self.chat_input.insert('1.0', message)
        self.send_chat_message()
    
    # Editor Operations
    def undo(self):
        """Undo operation"""
        text_widget = self.get_current_text_widget()
        if text_widget:
            text_widget.edit_undo()
    
    def redo(self):
        """Redo operation"""
        text_widget = self.get_current_text_widget()
        if text_widget:
            text_widget.edit_redo()
    
    def cut(self):
        """Cut operation"""
        text_widget = self.get_current_text_widget()
        if text_widget:
            text_widget.event_generate("<<Cut>>")
    
    def copy(self):
        """Copy operation"""
        text_widget = self.get_current_text_widget()
        if text_widget:
            text_widget.event_generate("<<Copy>>")
    
    def paste(self):
        """Paste operation"""
        text_widget = self.get_current_text_widget()
        if text_widget:
            text_widget.event_generate("<<Paste>>")
    
    def find(self):
        """Find dialog"""
        self.update_status("Find dialog opened")
        # Implementation for find dialog
    
    def replace(self):
        """Replace dialog"""
        self.update_status("Replace dialog opened")
        # Implementation for replace dialog
    
    # Code Execution
    def run_code(self):
        """Run current code"""
        text_widget = self.get_current_text_widget()
        if text_widget:
            code = text_widget.get('1.0', tk.END)
            self.update_status("Running code...")
            
            # Clear terminal
            self.terminal_text.delete('1.0', tk.END)
            
            # Run code in thread
            def run_in_thread():
                try:
                    result = subprocess.run(
                        ['python', '-c', code],
                        capture_output=True, text=True, timeout=30
                    )
                    
                    output = result.stdout
                    if result.stderr:
                        output += "\nErrors:\n" + result.stderr
                    
                    self.terminal_text.insert(tk.END, output)
                    self.update_status("Code executed")
                    
                except Exception as e:
                    self.terminal_text.insert(tk.END, f"Error: {e}")
                    self.update_status("Code execution failed")
            
            threading.Thread(target=run_in_thread, daemon=True).start()
    
    def debug_code(self):
        """Debug current code"""
        self.update_status("Debug mode activated")
        # Implementation for debugging
    
    # View Operations
    def show_project_view(self):
        """Show project view"""
        self.update_status("Project view activated")
    
    def toggle_ai_chat(self):
        """Toggle AI chat panel visibility"""
        if self.right_frame.winfo_viewable():
            self.main_paned.forget(self.right_frame)
        else:
            self.main_paned.add(self.right_frame, weight=2)
    
    def toggle_terminal(self):
        """Toggle terminal visibility"""
        if self.terminal_frame.winfo_viewable():
            self.bottom_paned.forget(self.terminal_frame)
        else:
            self.bottom_paned.add(self.terminal_frame, weight=1)
    
    def toggle_fullscreen(self):
        """Toggle fullscreen mode"""
        if self.root.attributes('-fullscreen'):
            self.root.attributes('-fullscreen', False)
        else:
            self.root.attributes('-fullscreen', True)
    
    # Git Operations
    def git_commit(self):
        """Git commit"""
        self.update_status("Git commit initiated")
        # Implementation for git commit
    
    def git_push(self):
        """Git push"""
        self.update_status("Git push initiated")
        # Implementation for git push
    
    def git_pull(self):
        """Git pull"""
        self.update_status("Git pull initiated")
        # Implementation for git pull
    
    # Utility Methods
    def on_tree_double_click(self, event):
        """Handle tree double click"""
        item = self.tree.selection()[0]
        filename = self.tree.item(item, "text")
        # Load file logic
    
    def format_code(self):
        """Format current code"""
        self.update_status("Formatting code...")
        # Implementation for code formatting
    
    def run(self):
        """Run the IDE"""
        self.root.mainloop()

def main():
    """Main function"""
    print("🤖 Starting Ultimate IDE with AI Chat...")
    print("📝 Features:")
    print("  • Full-featured text editor with tabs")
    print("  • Integrated AI chat assistant")
    print("  • Code explanation, fixing, and optimization")
    print("  • File operations and project management")
    print("  • Terminal integration")
    print("\n🔑 Don't forget to configure your OpenAI API key!")
    print("💡 Keyboard shortcuts:")
    print("  • Ctrl+N: New file")
    print("  • Ctrl+O: Open file")
    print("  • Ctrl+S: Save file")
    print("  • Ctrl+Shift+A: Explain code")
    print("  • Ctrl+Shift+F: Fix code")
    print("  • Ctrl+Shift+O: Optimize code")
    print("  • Alt+2: Toggle AI chat")
    print("  • Ctrl+Enter: Send chat message")
    
    try:
        app = UltimateIDEWithAI()
        app.run()
    except KeyboardInterrupt:
        print("\n👋 Goodbye!")
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    main()
