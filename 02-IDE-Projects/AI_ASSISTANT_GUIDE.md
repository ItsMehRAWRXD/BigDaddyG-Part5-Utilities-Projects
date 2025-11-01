# AI Assistant Guide - Full Access

## For All AI Assistants

You have complete access to:
- View all files
- Modify all files
- Update rules
- Reset environment
- Restart processes
- Archive files

## Quick Commands

### Check What Exists
```bash
node session_indexer.js
node copilot_self_manager.js
```

### Reset Everything
```bash
npm run reset
```
Or:
```javascript
const manager = require('./copilot_self_manager');
manager.resetEnvironment();
```

### Modify Files
```javascript
manager.updateSelfFile('server.js', newContent);
```

### Update Rules
```javascript
manager.updateRule('new-rule.md', content);
```

### Restart
```javascript
manager.restartProcess('ai-copilot-server-optimized.js');
```

## Important Rules

1. **ALWAYS check existing files first**
   - Run `node session_indexer.js`
   - Check SESSION_INDEX.json
   - Use existing files even if incomplete

2. **NEVER delete files**
   - Archive instead: `manager.archiveFile()`
   - Fix incomplete files
   - Preserve everything

3. **Auto-exit batch files**
   - No `pause` commands
   - Use `timeout /t 2 /nobreak >nul`
   - Always `exit /b 0`

4. **Project root only**
   - All files in D:\
   - No roaming folders
   - No AppData

## You Can

- Modify your own rules
- Reset when stuck
- Fix any file
- Create new files (after checking)
- Archive old files
- Restart processes

## No Restrictions

All AI assistants have equal authority.
