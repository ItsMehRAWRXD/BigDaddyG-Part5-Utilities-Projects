#!/usr/bin/env python3
"""
AI-Powered Text Editor with Embedded Chat
A standalone text editor with AI chat functionality built-in
"""

import tkinter as tk
from tkinter import ttk, scrolledtext, messagebox, filedialog, simpledialog
import threading
import requests
import json
import os
import sys
from datetime import datetime
import webbrowser

class AITextEditor:
    def __init__(self):
        self.root = tk.Tk()
        self.root.title("🤖 AI-Powered Text Editor")
        self.root.geometry("1200x800")
        self.root.configure(bg='#1e1e1e')
        
        # Configuration
        self.api_key = self.load_api_key()
        self.chat_history = []
        self.current_file = None
        
        # Configure styles
        self.setup_styles()
        
        # Create UI
        self.create_widgets()
        self.setup_bindings()
        
        # Load saved content
        self.load_saved_content()
    
    def setup_styles(self):
        """Configure the visual styles"""
        style = ttk.Style()
        style.theme_use('clam')
        
        # Configure colors for dark theme
        style.configure('Dark.TFrame', background='#1e1e1e')
        style.configure('Dark.TLabel', background='#1e1e1e', foreground='#d4d4d4')
        style.configure('Dark.TButton', background='#3c3c3c', foreground='#d4d4d4')
        style.configure('Dark.TEntry', background='#3c3c3c', foreground='#d4d4d4')
        style.configure('Dark.TText', background='#1e1e1e', foreground='#d4d4d4')
    
    def create_widgets(self):
        """Create the main UI widgets"""
        # Main container
        main_frame = ttk.Frame(self.root, style='Dark.TFrame')
        main_frame.pack(fill=tk.BOTH, expand=True, padx=5, pady=5)
        
        # Top toolbar
        self.create_toolbar(main_frame)
        
        # Main content area (editor + chat)
        content_frame = ttk.Frame(main_frame, style='Dark.TFrame')
        content_frame.pack(fill=tk.BOTH, expand=True, pady=(5, 0))
        
        # Editor panel
        self.create_editor_panel(content_frame)
        
        # Chat panel
        self.create_chat_panel(content_frame)
    
    def create_toolbar(self, parent):
        """Create the toolbar with file operations and AI functions"""
        toolbar = ttk.Frame(parent, style='Dark.TFrame')
        toolbar.pack(fill=tk.X, pady=(0, 5))
        
        # File operations
        ttk.Button(toolbar, text="📄 New", command=self.new_file, style='Dark.TButton').pack(side=tk.LEFT, padx=(0, 5))
        ttk.Button(toolbar, text="📂 Open", command=self.open_file, style='Dark.TButton').pack(side=tk.LEFT, padx=(0, 5))
        ttk.Button(toolbar, text="💾 Save", command=self.save_file, style='Dark.TButton').pack(side=tk.LEFT, padx=(0, 5))
        ttk.Button(toolbar, text="💾 Save As", command=self.save_as_file, style='Dark.TButton').pack(side=tk.LEFT, padx=(0, 15))
        
        # Separator
        separator = ttk.Separator(toolbar, orient='vertical')
        separator.pack(side=tk.LEFT, fill=tk.Y, padx=5)
        
        # AI functions
        ttk.Button(toolbar, text="🔍 Explain Code", command=self.explain_code, style='Dark.TButton').pack(side=tk.LEFT, padx=(0, 5))
        ttk.Button(toolbar, text="🔧 Fix Code", command=self.fix_code, style='Dark.TButton').pack(side=tk.LEFT, padx=(0, 5))
        ttk.Button(toolbar, text="⚡ Optimize", command=self.optimize_code, style='Dark.TButton').pack(side=tk.LEFT, padx=(0, 5))
        ttk.Button(toolbar, text="📝 Generate", command=self.generate_code, style='Dark.TButton').pack(side=tk.LEFT, padx=(0, 15))
        
        # Separator
        separator2 = ttk.Separator(toolbar, orient='vertical')
        separator2.pack(side=tk.LEFT, fill=tk.Y, padx=5)
        
        # API Key section
        ttk.Label(toolbar, text="API Key:", style='Dark.TLabel').pack(side=tk.LEFT, padx=(0, 5))
        self.api_key_entry = ttk.Entry(toolbar, width=30, show="*", style='Dark.TEntry')
        self.api_key_entry.pack(side=tk.LEFT, padx=(0, 5))
        if self.api_key:
            self.api_key_entry.insert(0, self.api_key)
        
        ttk.Button(toolbar, text="Save Key", command=self.save_api_key, style='Dark.TButton').pack(side=tk.LEFT, padx=(0, 5))
        
        # Status indicator
        self.status_label = ttk.Label(toolbar, text="●", foreground='red', style='Dark.TLabel')
        self.status_label.pack(side=tk.LEFT, padx=(10, 0))
        
        # Update status
        self.update_status()
    
    def create_editor_panel(self, parent):
        """Create the text editor panel"""
        editor_frame = ttk.Frame(parent, style='Dark.TFrame')
        editor_frame.pack(side=tk.LEFT, fill=tk.BOTH, expand=True, padx=(0, 5))
        
        # Editor label
        editor_label = ttk.Label(editor_frame, text="📝 Code Editor", style='Dark.TLabel')
        editor_label.pack(anchor=tk.W, pady=(0, 5))
        
        # Text editor with syntax highlighting
        self.text_editor = scrolledtext.ScrolledText(
            editor_frame,
            wrap=tk.WORD,
            font=('Consolas', 12),
            bg='#1e1e1e',
            fg='#d4d4d4',
            insertbackground='#d4d4d4',
            selectbackground='#264f78',
            selectforeground='#ffffff'
        )
        self.text_editor.pack(fill=tk.BOTH, expand=True)
        
        # Configure text tags for syntax highlighting
        self.setup_syntax_highlighting()
    
    def create_chat_panel(self, parent):
        """Create the AI chat panel"""
        chat_frame = ttk.Frame(parent, style='Dark.TFrame')
        chat_frame.pack(side=tk.RIGHT, fill=tk.BOTH, expand=False, padx=(5, 0))
        chat_frame.configure(width=400)
        chat_frame.pack_propagate(False)
        
        # Chat header
        chat_header = ttk.Frame(chat_frame, style='Dark.TFrame')
        chat_header.pack(fill=tk.X, pady=(0, 5))
        
        chat_label = ttk.Label(chat_header, text="🤖 AI Assistant", style='Dark.TLabel')
        chat_label.pack(side=tk.LEFT)
        
        clear_btn = ttk.Button(chat_header, text="🗑️", command=self.clear_chat, style='Dark.TButton')
        clear_btn.pack(side=tk.RIGHT)
        
        # Chat messages area
        self.chat_messages = scrolledtext.ScrolledText(
            chat_frame,
            wrap=tk.WORD,
            font=('Segoe UI', 10),
            bg='#252526',
            fg='#d4d4d4',
            insertbackground='#d4d4d4',
            state=tk.DISABLED,
            height=20
        )
        self.chat_messages.pack(fill=tk.BOTH, expand=True, pady=(0, 5))
        
        # Chat input area
        input_frame = ttk.Frame(chat_frame, style='Dark.TFrame')
        input_frame.pack(fill=tk.X)
        
        self.chat_input = tk.Text(
            input_frame,
            height=3,
            font=('Segoe UI', 10),
            bg='#3c3c3c',
            fg='#d4d4d4',
            insertbackground='#d4d4d4',
            wrap=tk.WORD
        )
        self.chat_input.pack(side=tk.LEFT, fill=tk.BOTH, expand=True, padx=(0, 5))
        
        send_btn = ttk.Button(input_frame, text="Send", command=self.send_message, style='Dark.TButton')
        send_btn.pack(side=tk.RIGHT)
        
        # Add welcome message
        self.add_chat_message("system", "👋 Welcome! I'm your AI coding assistant.\n\nI can help you:\n• Explain code\n• Fix bugs\n• Optimize performance\n• Generate new code\n• Answer questions\n\nEnter your OpenAI API key above to get started!")
    
    def setup_syntax_highlighting(self):
        """Setup basic syntax highlighting"""
        # Python keywords
        python_keywords = ['def', 'class', 'import', 'from', 'if', 'else', 'elif', 'for', 'while', 'try', 'except', 'finally', 'with', 'as', 'return', 'yield', 'lambda', 'and', 'or', 'not', 'in', 'is', 'True', 'False', 'None']
        
        for keyword in python_keywords:
            self.text_editor.tag_add("keyword", f"1.0", tk.END)
            self.text_editor.tag_configure("keyword", foreground="#569cd6")
        
        # Strings
        self.text_editor.tag_configure("string", foreground="#ce9178")
        
        # Comments
        self.text_editor.tag_configure("comment", foreground="#6a9955")
        
        # Numbers
        self.text_editor.tag_configure("number", foreground="#b5cea8")
    
    def setup_bindings(self):
        """Setup keyboard shortcuts and bindings"""
        # Auto-save
        self.text_editor.bind('<KeyRelease>', self.auto_save)
        
        # Chat input bindings
        self.chat_input.bind('<Control-Return>', lambda e: self.send_message())
        self.chat_input.bind('<KeyPress>', self.on_chat_input_key)
        
        # File operations
        self.root.bind('<Control-n>', lambda e: self.new_file())
        self.root.bind('<Control-o>', lambda e: self.open_file())
        self.root.bind('<Control-s>', lambda e: self.save_file())
        self.root.bind('<Control-Shift-s>', lambda e: self.save_as_file())
        
        # AI functions
        self.root.bind('<F1>', lambda e: self.explain_code())
        self.root.bind('<F2>', lambda e: self.fix_code())
        self.root.bind('<F3>', lambda e: self.optimize_code())
    
    def load_api_key(self):
        """Load API key from file"""
        try:
            with open('api_key.txt', 'r') as f:
                return f.read().strip()
        except FileNotFoundError:
            return ""
    
    def save_api_key(self):
        """Save API key to file"""
        self.api_key = self.api_key_entry.get().strip()
        if self.api_key:
            with open('api_key.txt', 'w') as f:
                f.write(self.api_key)
            self.update_status()
            self.add_chat_message("system", "✅ API key saved successfully!")
        else:
            messagebox.showwarning("Warning", "Please enter a valid API key.")
    
    def update_status(self):
        """Update the connection status indicator"""
        if self.api_key:
            self.status_label.configure(foreground='green')
        else:
            self.status_label.configure(foreground='red')
    
    def load_saved_content(self):
        """Load previously saved content"""
        try:
            with open('saved_content.txt', 'r', encoding='utf-8') as f:
                content = f.read()
                self.text_editor.insert('1.0', content)
        except FileNotFoundError:
            pass
    
    def auto_save(self, event=None):
        """Auto-save content to file"""
        try:
            content = self.text_editor.get('1.0', tk.END)
            with open('saved_content.txt', 'w', encoding='utf-8') as f:
                f.write(content)
        except Exception as e:
            print(f"Auto-save error: {e}")
    
    def add_chat_message(self, role, content):
        """Add a message to the chat"""
        self.chat_messages.configure(state=tk.NORMAL)
        
        # Add timestamp
        timestamp = datetime.now().strftime("%H:%M")
        
        if role == "user":
            self.chat_messages.insert(tk.END, f"[{timestamp}] You: ", "user_label")
            self.chat_messages.insert(tk.END, f"{content}\n\n")
        elif role == "assistant":
            self.chat_messages.insert(tk.END, f"[{timestamp}] AI: ", "assistant_label")
            self.chat_messages.insert(tk.END, f"{content}\n\n")
        else:  # system
            self.chat_messages.insert(tk.END, f"ℹ️ {content}\n\n", "system_label")
        
        # Configure message styles
        self.chat_messages.tag_configure("user_label", foreground="#569cd6", font=('Segoe UI', 10, 'bold'))
        self.chat_messages.tag_configure("assistant_label", foreground="#4ec9b0", font=('Segoe UI', 10, 'bold'))
        self.chat_messages.tag_configure("system_label", foreground="#808080", font=('Segoe UI', 9, 'italic'))
        
        self.chat_messages.configure(state=tk.DISABLED)
        self.chat_messages.see(tk.END)
    
    def send_message(self):
        """Send a message to the AI"""
        message = self.chat_input.get('1.0', tk.END).strip()
        if not message:
            return
        
        if not self.api_key:
            self.add_chat_message("system", "❌ Please enter your OpenAI API key first!")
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
        self.chat_messages.tag_configure(loading_id, foreground="#808080", font=('Segoe UI', 9, 'italic'))
        self.chat_messages.configure(state=tk.DISABLED)
        self.chat_messages.see(tk.END)
        return loading_id
    
    def call_ai_api(self, message, loading_id):
        """Call the OpenAI API"""
        try:
            # Get current code context
            current_code = self.text_editor.get('1.0', tk.END).strip()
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
        self.chat_messages.insert(tk.END, f"[{timestamp}] AI: ", "assistant_label")
        self.chat_messages.insert(tk.END, f"{response}\n\n")
        
        self.chat_messages.configure(state=tk.DISABLED)
        self.chat_messages.see(tk.END)
    
    def clear_chat(self):
        """Clear the chat history"""
        self.chat_messages.configure(state=tk.NORMAL)
        self.chat_messages.delete('1.0', tk.END)
        self.chat_messages.configure(state=tk.DISABLED)
        self.chat_history = []
        self.add_chat_message("system", "Chat cleared! Ready for a fresh conversation.")
    
    def on_chat_input_key(self, event):
        """Handle key presses in chat input"""
        if event.keysym == 'Return' and not event.state & 0x4:  # Enter without Ctrl
            self.send_message()
            return 'break'
    
    # File operations
    def new_file(self):
        """Create a new file"""
        if messagebox.askyesno("New File", "Create a new file? Unsaved changes will be lost."):
            self.text_editor.delete('1.0', tk.END)
            self.current_file = None
            self.auto_save()
    
    def open_file(self):
        """Open a file"""
        file_path = filedialog.askopenfilename(
            title="Open File",
            filetypes=[
                ("All Files", "*.*"),
                ("Python Files", "*.py"),
                ("Text Files", "*.txt"),
                ("JavaScript Files", "*.js"),
                ("HTML Files", "*.html"),
                ("CSS Files", "*.css"),
                ("JSON Files", "*.json")
            ]
        )
        
        if file_path:
            try:
                with open(file_path, 'r', encoding='utf-8') as f:
                    content = f.read()
                    self.text_editor.delete('1.0', tk.END)
                    self.text_editor.insert('1.0', content)
                    self.current_file = file_path
                    self.auto_save()
            except Exception as e:
                messagebox.showerror("Error", f"Failed to open file: {e}")
    
    def save_file(self):
        """Save the current file"""
        if self.current_file:
            try:
                content = self.text_editor.get('1.0', tk.END)
                with open(self.current_file, 'w', encoding='utf-8') as f:
                    f.write(content)
                self.auto_save()
                messagebox.showinfo("Success", "File saved successfully!")
            except Exception as e:
                messagebox.showerror("Error", f"Failed to save file: {e}")
        else:
            self.save_as_file()
    
    def save_as_file(self):
        """Save file with a new name"""
        file_path = filedialog.asksaveasfilename(
            title="Save As",
            defaultextension=".txt",
            filetypes=[
                ("All Files", "*.*"),
                ("Python Files", "*.py"),
                ("Text Files", "*.txt"),
                ("JavaScript Files", "*.js"),
                ("HTML Files", "*.html"),
                ("CSS Files", "*.css"),
                ("JSON Files", "*.json")
            ]
        )
        
        if file_path:
            try:
                content = self.text_editor.get('1.0', tk.END)
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(content)
                self.current_file = file_path
                self.auto_save()
                messagebox.showinfo("Success", "File saved successfully!")
            except Exception as e:
                messagebox.showerror("Error", f"Failed to save file: {e}")
    
    # AI Code functions
    def explain_code(self):
        """Explain the selected or all code"""
        selected_text = self.get_selected_text()
        if not selected_text:
            messagebox.showwarning("Warning", "Please select some code to explain.")
            return
        
        message = f"Please explain this code:\n\n```\n{selected_text}\n```"
        self.chat_input.delete('1.0', tk.END)
        self.chat_input.insert('1.0', message)
        self.send_message()
    
    def fix_code(self):
        """Fix the selected or all code"""
        selected_text = self.get_selected_text()
        if not selected_text:
            messagebox.showwarning("Warning", "Please select some code to fix.")
            return
        
        message = f"Please fix any bugs or issues in this code:\n\n```\n{selected_text}\n```"
        self.chat_input.delete('1.0', tk.END)
        self.chat_input.insert('1.0', message)
        self.send_message()
    
    def optimize_code(self):
        """Optimize the selected or all code"""
        selected_text = self.get_selected_text()
        if not selected_text:
            messagebox.showwarning("Warning", "Please select some code to optimize.")
            return
        
        message = f"Please optimize this code for better performance and readability:\n\n```\n{selected_text}\n```"
        self.chat_input.delete('1.0', tk.END)
        self.chat_input.insert('1.0', message)
        self.send_message()
    
    def generate_code(self):
        """Generate code based on description"""
        description = simpledialog.askstring("Generate Code", "Describe what code you want to generate:")
        if description:
            message = f"Please generate code for: {description}"
            self.chat_input.delete('1.0', tk.END)
            self.chat_input.insert('1.0', message)
            self.send_message()
    
    def get_selected_text(self):
        """Get selected text or all text if nothing is selected"""
        try:
            selected = self.text_editor.get(tk.SEL_FIRST, tk.SEL_LAST)
            return selected
        except tk.TclError:
            # No selection, return all text
            return self.text_editor.get('1.0', tk.END).strip()
    
    def run(self):
        """Start the application"""
        self.root.mainloop()

def main():
    """Main function"""
    print("🤖 Starting AI-Powered Text Editor...")
    print("📝 Features:")
    print("  • Full-featured text editor")
    print("  • AI chat assistant")
    print("  • Code explanation, fixing, and optimization")
    print("  • Auto-save functionality")
    print("  • File operations")
    print("\n🔑 Don't forget to enter your OpenAI API key!")
    print("💡 Keyboard shortcuts:")
    print("  • Ctrl+N: New file")
    print("  • Ctrl+O: Open file")
    print("  • Ctrl+S: Save file")
    print("  • F1: Explain code")
    print("  • F2: Fix code")
    print("  • F3: Optimize code")
    print("  • Ctrl+Enter: Send chat message")
    
    try:
        app = AITextEditor()
        app.run()
    except KeyboardInterrupt:
        print("\n👋 Goodbye!")
    except Exception as e:
        print(f"❌ Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
