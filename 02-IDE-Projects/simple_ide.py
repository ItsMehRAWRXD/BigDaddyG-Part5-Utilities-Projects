import tkinter as tk
from ai_copilot import ai_suggest, ai_explain, ai_fix

def suggest():
    text = text_area.get("1.0", tk.INSERT)
    suggestion = ai_suggest(text)
    text_area.insert(tk.INSERT, suggestion)

def explain():
    try:
        selected = text_area.get(tk.SEL_FIRST, tk.SEL_LAST)
    except:
        selected = text_area.get("1.0", tk.END)
    explanation = ai_explain(selected)
    print(explanation)

def fix():
    try:
        selected = text_area.get(tk.SEL_FIRST, tk.SEL_LAST)
        fixed = ai_fix(selected)
        text_area.delete(tk.SEL_FIRST, tk.SEL_LAST)
        text_area.insert(tk.INSERT, fixed)
    except:
        pass

root = tk.Tk()
root.title("Simple IDE")

text_area = tk.Text(root, height=20, width=80)
text_area.pack()

tk.Button(root, text="AI Suggest", command=suggest).pack(side=tk.LEFT)
tk.Button(root, text="Explain", command=explain).pack(side=tk.LEFT)
tk.Button(root, text="Fix", command=fix).pack(side=tk.LEFT)

root.mainloop()