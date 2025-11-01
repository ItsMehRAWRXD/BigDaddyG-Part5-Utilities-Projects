import tkinter as tk
from tkinter import ttk, filedialog, messagebox, scrolledtext
import os
import subprocess

class MultiTabEditor:
    def __init__(self):
        self.root = tk.Tk()
        self.root.title("Multi-Tab Editor with AI Copilot")
        self.root.geometry("1000x700")
        
        # Create notebook for tabs
        self.notebook = ttk.Notebook(self.root)
        self.notebook.pack(fill=tk.BOTH, expand=True, padx=5, pady=5)
        
        # Track open files
        self.open_files = {}
        
        # Create toolbar
        self.create_toolbar()
        
        # Create first tab
        self.new_file()
    
    def create_toolbar(self):
        toolbar = tk.Frame(self.root)
        toolbar.pack(fill=tk.X, before=self.notebook)
        
        tk.Button(toolbar, text="New", command=self.new_file).pack(side=tk.LEFT, padx=2)
        tk.Button(toolbar, text="Open", command=self.open_file).pack(side=tk.LEFT, padx=2)
        tk.Button(toolbar, text="Save", command=self.save_file).pack(side=tk.LEFT, padx=2)
        tk.Button(toolbar, text="AI Create File", command=self.ai_create_file).pack(side=tk.LEFT, padx=2)
        tk.Button(toolbar, text="AI Suggest", command=self.ai_suggest).pack(side=tk.LEFT, padx=2)
        tk.Button(toolbar, text="Show Tree", command=self.show_directory_tree).pack(side=tk.LEFT, padx=2)
    
    def new_file(self, filename="Untitled"):
        frame = tk.Frame(self.notebook)
        text_area = scrolledtext.ScrolledText(frame, wrap=tk.WORD, font=("Consolas", 11))
        text_area.pack(fill=tk.BOTH, expand=True)
        
        self.notebook.add(frame, text=filename)
        self.notebook.select(frame)
        self.open_files[frame] = {"filename": filename, "text_area": text_area, "saved": True}
    
    def open_file(self):
        filename = filedialog.askopenfilename()
        if filename:
            with open(filename, 'r') as f:
                content = f.read()
            
            self.new_file(os.path.basename(filename))
            current_frame = self.get_current_frame()
            self.open_files[current_frame]["text_area"].insert("1.0", content)
            self.open_files[current_frame]["filename"] = filename
    
    def save_file(self):
        current_frame = self.get_current_frame()
        if not current_frame:
            return
        
        filename = self.open_files[current_frame]["filename"]
        if filename == "Untitled":
            filename = filedialog.asksaveasfilename()
            if not filename:
                return
        
        content = self.open_files[current_frame]["text_area"].get("1.0", tk.END)
        with open(filename, 'w') as f:
            f.write(content)
        
        self.open_files[current_frame]["filename"] = filename
        self.notebook.tab(current_frame, text=os.path.basename(filename))
    
    def ai_create_file(self):
        prompt = tk.simpledialog.askstring("AI Create File", "What file should I create?")
        if not prompt:
            return
        
        # AI generates filename and content
        result = subprocess.run(['python', '-c', f'''
import subprocess
result = subprocess.run(["python", "ai_explain.py", "Create a file for: {prompt}"], capture_output=True, text=True)
lines = result.stdout.strip().split("\\n")
filename = lines[0] if lines else "ai_generated.py"
content = "\\n".join(lines[1:]) if len(lines) > 1 else "# AI generated file"
print(f"{{filename}}|||{{content}}")
        '''], capture_output=True, text=True)
        
        if "|||" in result.stdout:
            filename, content = result.stdout.strip().split("|||", 1)
            self.new_file(filename)
            current_frame = self.get_current_frame()
            self.open_files[current_frame]["text_area"].insert("1.0", content)
    
    def ai_suggest(self):
        current_frame = self.get_current_frame()
        if not current_frame:
            return
        
        text_area = self.open_files[current_frame]["text_area"]
        cursor_pos = text_area.index(tk.INSERT)
        text_before = text_area.get("1.0", cursor_pos)
        
        result = subprocess.run(['python', 'ai_explain.py', f'Complete: {text_before}'], 
                               capture_output=True, text=True)
        
        if result.stdout.strip():
            text_area.insert(cursor_pos, result.stdout.strip())
    
    def show_directory_tree(self):
        tree_window = tk.Toplevel(self.root)
        tree_window.title("Directory Tree")
        tree_window.geometry("400x500")
        
        tree = ttk.Treeview(tree_window)
        tree.pack(fill=tk.BOTH, expand=True)
        
        # Build tree
        self.build_tree(tree, "", "D:/")
        
        def on_double_click(event):
            item = tree.selection()[0]
            filepath = tree.item(item, "values")[0] if tree.item(item, "values") else None
            if filepath and os.path.isfile(filepath):
                self.open_file_from_path(filepath)
        
        tree.bind("<Double-1>", on_double_click)
    
    def build_tree(self, tree, parent, path):
        try:
            for item in sorted(os.listdir(path)):
                if item.startswith('.'):
                    continue
                
                item_path = os.path.join(path, item)
                if os.path.isdir(item_path):
                    node = tree.insert(parent, "end", text=f"📁 {item}", values=[item_path])
                    # Add placeholder for lazy loading
                    tree.insert(node, "end", text="Loading...")
                else:
                    tree.insert(parent, "end", text=f"📄 {item}", values=[item_path])
        except PermissionError:
            pass
    
    def open_file_from_path(self, filepath):
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            
            self.new_file(os.path.basename(filepath))
            current_frame = self.get_current_frame()
            self.open_files[current_frame]["text_area"].insert("1.0", content)
            self.open_files[current_frame]["filename"] = filepath
        except Exception as e:
            messagebox.showerror("Error", f"Could not open file: {e}")
    
    def get_current_frame(self):
        try:
            return self.notebook.nametowidget(self.notebook.select())
        except:
            return None
    
    def run(self):
        self.root.mainloop()

if __name__ == "__main__":
    import tkinter.simpledialog
    editor = MultiTabEditor()
    editor.run()