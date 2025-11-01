import tkinter as tk
from tkinter import ttk, filedialog, messagebox
import subprocess
import os

class UltimateIDE:
    def __init__(self):
        self.root = tk.Tk()
        self.root.title("Ultimate IDE")
        self.root.geometry("1200x800")
        
        self.current_file = None
        self.setup_ui()
        self.setup_shortcuts()
    
    def setup_ui(self):
        # Menu
        menubar = tk.Menu(self.root)
        self.root.config(menu=menubar)
        
        file_menu = tk.Menu(menubar, tearoff=0)
        menubar.add_cascade(label="File", menu=file_menu)
        file_menu.add_command(label="New", command=self.new_file, accelerator="Ctrl+N")
        file_menu.add_command(label="Open", command=self.open_file, accelerator="Ctrl+O")
        file_menu.add_command(label="Save", command=self.save_file, accelerator="Ctrl+S")
        
        # Text editor
        self.text = tk.Text(self.root, font=('Consolas', 12), wrap=tk.NONE, undo=True)
        self.text.pack(fill=tk.BOTH, expand=True)
        
        # Status bar
        self.status = tk.Label(self.root, text="Ready", anchor=tk.W, relief=tk.SUNKEN)
        self.status.pack(side=tk.BOTTOM, fill=tk.X)
    
    def setup_shortcuts(self):
        # Essential shortcuts
        shortcuts = {
            '<Control-n>': self.new_file,
            '<Control-o>': self.open_file,
            '<Control-s>': self.save_file,
            '<Control-space>': self.ai_complete,
            '<Control-e>': self.ai_explain,
            '<Control-f>': self.ai_fix,
            '<Control-d>': self.duplicate_line,
            '<Control-slash>': self.toggle_comment,
            '<Control-l>': self.goto_line,
            '<F5>': self.run_code,
            '<F9>': self.debug_code,
            '<Control-z>': lambda: self.text.edit_undo(),
            '<Control-y>': lambda: self.text.edit_redo(),
        }
        
        for key, func in shortcuts.items():
            self.root.bind(key, lambda e, f=func: f())
    
    # AI Features
    def ai_complete(self):
        cursor_pos = self.text.index(tk.INSERT)
        text_before = self.text.get("1.0", cursor_pos)
        
        result = subprocess.run(['python', 'ai_explain.py', f'Complete: {text_before}'], 
                               capture_output=True, text=True)
        if result.stdout.strip():
            self.text.insert(cursor_pos, result.stdout.strip())
    
    def ai_explain(self):
        selected = self.get_selection()
        result = subprocess.run(['python', 'ai_explain.py', selected], 
                               capture_output=True, text=True)
        messagebox.showinfo("AI Explanation", result.stdout)
    
    def ai_fix(self):
        selected = self.get_selection()
        result = subprocess.run(['python', 'ai_explain.py', f'Fix: {selected}'], 
                               capture_output=True, text=True)
        if result.stdout.strip():
            self.replace_selection(result.stdout.strip())
    
    # File operations
    def new_file(self):
        self.text.delete("1.0", tk.END)
        self.current_file = None
        self.status.config(text="New file")
    
    def open_file(self):
        filename = filedialog.askopenfilename()
        if filename:
            with open(filename, 'r') as f:
                content = f.read()
            self.text.delete("1.0", tk.END)
            self.text.insert("1.0", content)
            self.current_file = filename
            self.status.config(text=f"Opened: {os.path.basename(filename)}")
    
    def save_file(self):
        if not self.current_file:
            self.current_file = filedialog.asksaveasfilename()
        
        if self.current_file:
            with open(self.current_file, 'w') as f:
                f.write(self.text.get("1.0", tk.END))
            self.status.config(text=f"Saved: {os.path.basename(self.current_file)}")
    
    # Editor features
    def duplicate_line(self):
        line = self.text.get("insert linestart", "insert lineend")
        self.text.insert("insert lineend", "\n" + line)
    
    def toggle_comment(self):
        line = self.text.get("insert linestart", "insert lineend")
        if line.strip().startswith('#'):
            new_line = line.replace('#', '', 1)
        else:
            new_line = '#' + line
        
        self.text.delete("insert linestart", "insert lineend")
        self.text.insert("insert linestart", new_line)
    
    def goto_line(self):
        line_num = tk.simpledialog.askinteger("Go to Line", "Line number:")
        if line_num:
            self.text.mark_set("insert", f"{line_num}.0")
            self.text.see("insert")
    
    def run_code(self):
        if self.current_file and self.current_file.endswith('.py'):
            subprocess.run(['python', self.current_file])
    
    def debug_code(self):
        if self.current_file and self.current_file.endswith('.py'):
            subprocess.run(['python', '-m', 'pdb', self.current_file])
    
    # Utility methods
    def get_selection(self):
        try:
            return self.text.get(tk.SEL_FIRST, tk.SEL_LAST)
        except:
            return self.text.get("insert linestart", "insert lineend")
    
    def replace_selection(self, text):
        try:
            self.text.delete(tk.SEL_FIRST, tk.SEL_LAST)
            self.text.insert(tk.INSERT, text)
        except:
            pass
    
    def run(self):
        self.root.mainloop()

if __name__ == "__main__":
    import tkinter.simpledialog
    ide = UltimateIDE()
    ide.run()