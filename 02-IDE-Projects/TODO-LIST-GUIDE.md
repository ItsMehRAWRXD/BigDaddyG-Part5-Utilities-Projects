# 📋 TODO LIST - USER GUIDE

## ✅ PERSISTENT TASK MANAGEMENT ABOVE CHAT

---

## 🎯 WHAT IT IS

A **persistent TODO list** integrated directly above the AI chat panel that:
- Tracks user tasks manually added
- Automatically tracks AI agentic mode tasks
- Persists through reloads and app exits
- Provides full task management (add, edit, delete, complete, reorder)

---

## 📍 LOCATION

**Above the AI Chat panel** - Always visible when chat is open (`Ctrl+L`)

```
┌────────────────────────────┐
│  📋 Tasks & Goals          │ ← TODO LIST HERE
│  ─────────────────────     │
│  Add new task...           │
│  ☐ Task 1                  │
│  ☑ Task 2 (completed)      │
└────────────────────────────┘
┌────────────────────────────┐
│  AI CHAT                   │ ← CHAT BELOW
│  ─────────────────────────  │
│  Messages here...          │
└────────────────────────────┘
```

---

## ✨ FEATURES

### **1. Add Tasks**
- Type in input box and press `Enter`
- Or click "Add" button
- Tasks are immediately saved
- Notification confirms addition

### **2. Complete Tasks**
- Click checkbox to toggle completion
- Completed tasks show with strikethrough
- Green success notification when completed
- Completion time tracked

### **3. Edit Tasks**
- Click ✏️ edit button
- Type new text in prompt
- Changes saved instantly

### **4. Delete Tasks**
- Click 🗑️ delete button
- Immediate removal
- Notification confirms deletion

### **5. Reorder Tasks**
- Click ↑ to move task up
- Click ↓ to move task down
- New order saved automatically

### **6. Clear Completed**
- Click 🗑️ in header
- Removes all completed tasks
- Shows count of removed tasks

### **7. Collapse/Expand**
- Click ⬇️ in header to collapse
- Click ⬆️ to expand
- Saves space when not in use

---

## 🤖 AI INTEGRATION

### **Agentic Mode Auto-Tasks**

When Agentic Mode executes a task:
1. Task is automatically added to TODO list
2. Marked with 🤖 AI badge
3. Progress shown in notifications
4. Automatically marked complete when done

**Example:**
```
User enables Agentic Mode
AI receives task: "Refactor login component"
→ TODO appears: "🤖 AI: Refactor login component"
→ AI executes task
→ TODO automatically checked off
```

---

## 💾 PERSISTENCE

### **LocalStorage**
All tasks stored in browser's localStorage:
- Survives page reloads
- Survives browser restarts  
- Survives IDE exits
- Cleared only when manually deleted or browser data cleared

### **Storage Key:**
```javascript
'ide-todos'
```

### **Data Structure:**
```javascript
[
  {
    id: "1696334400000",
    text: "Implement user authentication",
    completed: false,
    source: "user", // or "ai"
    createdAt: 1696334400000,
    completedAt: null
  }
]
```

---

## 🎨 UI ELEMENTS

### **Header**
- **Title:** "📋 Tasks & Goals"
- **Add Button (➕):** Quick add
- **Clear Completed (🗑️):** Remove done tasks
- **Collapse (⬇️):** Hide list

### **Input Section**
- Text input field
- "Add" button
- Placeholder: "Add a new task... (Press Enter)"

### **Task Items**
Each task shows:
- ☐ Checkbox (unchecked) or ☑ (checked)
- Task text
- Source badge: 👤 User or 🤖 AI
- Timestamp: "5m ago", "2h ago", "3d ago"
- Action buttons: ↑ ↓ ✏️ 🗑️

### **Stats Footer**
- **Total:** Count of all tasks
- **Active:** Incomplete tasks
- **Completed:** Done tasks

---

## 🔔 NOTIFICATIONS

All TODO actions show notifications:

| Action | Notification |
|--------|-------------|
| Task added | "Task added" (green) |
| Task completed | "Task completed!" (green) |
| Task removed | "Task removed" (blue) |
| Cleared completed | "Cleared N completed tasks" (green) |

---

## ⌨️ KEYBOARD SHORTCUTS

| Key | Action |
|-----|--------|
| `Enter` | Add task (when input focused) |
| `Ctrl+L` | Open chat (shows TODO list) |

---

## 🔧 USE CASES

### **1. Daily Development Tasks**
```
☐ Fix login bug
☐ Review PR #234
☐ Update documentation
☐ Deploy to staging
```

### **2. AI-Assisted Development**
```
☐ Manual: Write test cases
🤖 AI: Generate test data
🤖 AI: Refactor components
☐ Manual: Code review
```

### **3. Project Milestones**
```
☑ Setup project structure
☑ Implement auth
☐ Build dashboard
☐ Add API integration
☐ Write tests
```

### **4. Learning Goals**
```
☐ Learn React Hooks
☐ Master TypeScript
☐ Study design patterns
☐ Build portfolio project
```

---

## 💡 PRO TIPS

### **1. Use AI Agentic Mode**
Let AI create and complete tasks automatically:
```
You: "Refactor the entire authentication system"
→ AI creates TODO
→ AI works on it
→ AI marks complete
→ You review
```

### **2. Combine Manual + AI**
```
☐ Design API endpoints (you)
🤖 Generate OpenAPI spec (AI)
🤖 Create client SDK (AI)
☐ Test endpoints (you)
```

### **3. Track Progress**
Watch the stats footer:
- Start of day: 0 Total, 0 Completed
- End of day: 12 Total, 10 Completed
- Progress tracker!

### **4. Prioritize with Reordering**
Most important tasks at top:
```
↑ ☐ Critical bug fix
↑ ☐ Client demo prep
   ☐ Refactor old code
   ☐ Update README
```

### **5. Weekly Cleanup**
Every week:
1. Click "Clear Completed"
2. Review active tasks
3. Delete obsolete tasks
4. Start fresh!

---

## 🚀 GETTING STARTED

### **Step 1: Open Chat**
```
Press Ctrl+L
```

### **Step 2: See TODO List Above**
```
📋 Tasks & Goals appears at top
```

### **Step 3: Add Your First Task**
```
Type: "Review project requirements"
Press Enter
```

### **Step 4: Enable Agentic Mode (Optional)**
```
Ctrl+Shift+A
Let AI add its own tasks
```

### **Step 5: Work Through Tasks**
```
Check them off as you complete
Watch your progress!
```

---

## 📊 EXAMPLE WORKFLOW

### **Morning:**
```
1. Open IDE (Ctrl+L)
2. See yesterday's tasks still there
3. Add today's new tasks:
   ☐ Review emails
   ☐ Fix reported bugs
   ☐ Team meeting at 10am
```

### **During Work:**
```
4. Enable Agentic Mode
5. Ask AI: "Optimize database queries"
6. TODO appears: 🤖 AI: Optimize database queries
7. AI works on it
8. TODO auto-completes
```

### **End of Day:**
```
9. Check stats:
   Total: 8
   Active: 2
   Completed: 6
10. Clear completed tasks
11. Tomorrow's tasks stay in list
```

---

## 🔄 PERSISTENCE DETAILS

### **What's Saved:**
✅ Task text  
✅ Completion status  
✅ Creation time  
✅ Completion time  
✅ Source (user vs AI)  
✅ Task order  

### **What's NOT Saved:**
❌ Collapsed state (resets on reload)  
❌ Input field text (clears on add)  

### **When Data is Saved:**
- ✅ Immediately on every action
- ✅ Add task → saved
- ✅ Complete task → saved
- ✅ Delete task → saved
- ✅ Reorder task → saved
- ✅ Edit task → saved

### **When Data is Lost:**
- ❌ Clear browser data
- ❌ Clear localStorage
- ❌ Click "Clear Completed" (only completed tasks)

---

## 🎯 COMPARISON

### **Before TODO List:**
- Tasks in notepad elsewhere
- Lose track of what AI did
- No persistence
- Manual tracking

### **After TODO List:**
- Tasks right in IDE
- See exactly what AI does
- Auto-saves everything
- Progress at a glance

---

## 📱 TECHNICAL DETAILS

### **File:** `js/ui/todoList.js`
### **CSS:** `css/todoList.css`
### **Storage:** `localStorage['ide-todos']`
### **Integration:** Embedded in `chatPanel.js`

### **Key Functions:**
```javascript
todoList.addTodo(text, source)  // Add task
todoList.toggleTodo(id)         // Complete/uncomplete
todoList.removeTodo(id)         // Delete task
todoList.editTodo(id, text)     // Edit task
todoList.moveTodoUp(id)         // Reorder up
todoList.moveTodoDown(id)       // Reorder down
todoList.clearCompleted()       // Remove done tasks
```

---

## 🎉 READY TO USE!

**Open chat (`Ctrl+L`) and start adding tasks!**

Your TODO list is:
- ✅ Persistent
- ✅ AI-integrated
- ✅ Always visible
- ✅ Fully featured
- ✅ Ready to go!

**Happy task tracking!** 📋✨

