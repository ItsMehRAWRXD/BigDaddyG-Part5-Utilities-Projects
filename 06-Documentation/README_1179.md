# BigDaddyG Agent Orchestrator

🤖 **"Hello! I'm BigDaddyG, your AI Orchestrator"**

Advanced multi-agent orchestration system for processing and learning from your D drive's 2TB of data.

---

## 🚀 Quick Start (Windows)

### Method 1: Simple Activation
```powershell
# Navigate to orchestrator
cd D:\BigDaddyG-Agent-Orchestrator

# Activate the system
python activate_agents.py
```

### Method 2: Run Full Orchestrator
```powershell
# Navigate to orchestrator
cd D:\BigDaddyG-Agent-Orchestrator

# Start the full orchestrator (runs continuously)
python agent_orchestrator.py
```

### Method 3: Using Runner Script
```powershell
# Navigate to orchestrator
cd D:\BigDaddyG-Agent-Orchestrator

# Run via runner
python run_orchestrator.py
```

---

## 📋 Available Agents

### 1. Elder Agent
- **Role:** Master Orchestrator
- **Capabilities:**
  - Coordinates all agents
  - Manages workflows
  - Decision making
- **Status:** 🟢 ACTIVE

### 2. Fetcher Agent
- **Role:** Data Retrieval Specialist
- **Capabilities:**
  - Web scraping
  - Data fetching
  - API integration
- **Status:** 🟢 ACTIVE

### 3. Browser Agent
- **Role:** Browser Automation
- **Capabilities:**
  - Navigation control
  - DOM manipulation
  - Page analysis
- **Status:** 🟢 ACTIVE

### 4. Parser Agent
- **Role:** Data Processing
- **Capabilities:**
  - Parse HTML/JSON/XML
  - Extract patterns
  - Data transformation
- **Status:** 🟢 ACTIVE

---

## 🛠️ System Capabilities

✅ Real-time code analysis and processing  
✅ Web scraping and data extraction  
✅ Pattern recognition in learning data  
✅ Multi-agent task orchestration  
✅ Access to D Drive learning data (2TB)  
✅ Automated task scheduling  
✅ Performance monitoring and optimization  

---

## 📁 System Structure

```
BigDaddyG-Agent-Orchestrator/
├── agent_orchestrator.py      # Main orchestrator engine
├── activate_agents.py         # Quick activation script
├── run_orchestrator.py        # Runner script
├── enhanced_bigdaddyg_api.py  # API endpoints
├── data_processing_agents.py  # Data processing agents
├── cloudminer_integration.py  # CloudMiner integration
├── startup_script.py          # Startup utilities
├── logs/                      # Log files
├── data/                      # Data cache
├── cache/                     # Cache storage
└── agent_status.json          # Agent status tracking
```

---

## 🎯 Usage Examples

### 1. Activate Agents
```powershell
python activate_agents.py
```
**What it does:**
- Introduces all agents
- Shows capabilities
- Creates necessary directories
- Saves agent status

### 2. Run Orchestrator
```powershell
python agent_orchestrator.py
```
**What it does:**
- Scans D drive for learning data
- Runs continuously
- Executes agent tasks
- Monitors performance

### 3. Check Status
```powershell
Get-Content agent_status.json
```
**Shows:**
- Current agent status
- Last update timestamp
- Orchestrator state

---

## 🔧 Task Types

The orchestrator can execute these tasks:

### 1. Code Analysis
- Analyzes Python files
- Counts functions, classes, imports
- Extracts code metrics

### 2. Data Processing
- Processes data files
- Analyzes file sizes
- Updates access tracking

### 3. Web Scraping
- Fetches web content
- Extracts data
- Returns status codes

### 4. Pattern Recognition
- Finds patterns in data
- Counts matches
- Extracts insights

### 5. Generic Tasks
- Handles custom tasks
- Returns timestamps
- Logs execution

---

## 📊 Monitoring

### Check Logs
```powershell
Get-Content logs\orchestrator.log
```

### View Agent Status
```powershell
python -c "import json; print(json.dumps(json.load(open('agent_status.json')), indent=2))"
```

### Monitor Performance
The orchestrator automatically logs:
- Task execution times
- Agent performance metrics
- Success/failure rates
- Resource usage

---

## 🎨 Integration with HTML Interface

The orchestrator integrates with the BigDaddyG Self-Made Browser HTML interface:

### WebSocket Connection
- Connects to `ws://localhost:8001`
- Sends agent status updates
- Receives commands from UI

### Agent Control
From the HTML interface, you can:
- Start/stop agents
- Send commands
- View agent status
- Monitor performance

---

## 🔍 Scanning D Drive

The orchestrator scans for these file types:
- `*.json`, `*.txt`, `*.md`
- `*.py`, `*.js`, `*.html`, `*.css`
- `*.cpp`, `*.hpp`, `*.c`, `*.h`
- `*.asm`, `*.ps1`, `*.bat`
- `*.xml`, `*.yaml`, `*.yml`
- `*.csv`, `*.log`

### Data Collection
When scanning D drive:
1. Indexes all matching files
2. Tracks file sizes
3. Records access times
4. Stores metadata

---

## 🚦 Agent Status Codes

- 🟢 **ACTIVE** - Agent is running and ready
- 🔴 **OFFLINE** - Agent is not responding
- 🟡 **BUSY** - Agent is processing a task
- ⚪ **IDLE** - Agent is waiting for tasks
- 🔵 **ERROR** - Agent encountered an error

---

## 📝 Configuration

### Database Location
- SQLite database: `D:/BigDaddyG-Agent-Orchestrator/data_cache.db`

### Log Directory
- Logs: `D:/BigDaddyG-Agent-Orchestrator/logs/`

### Data Directory
- Data cache: `D:/BigDaddyG-Agent-Orchestrator/data/`

---

## 🎓 Learning Data Access

The orchestrator can:
1. **Scan** D drive for learning data
2. **Index** files by type and location
3. **Track** file access and usage
4. **Analyze** patterns in your data
5. **Extract** insights from your content

---

## 🆘 Troubleshooting

### Issue: Can't find python
```powershell
# Use py instead
py activate_agents.py
```

### Issue: Import errors
```powershell
# Install dependencies
pip install aiofiles aiohttp sqlalchemy
```

### Issue: Permission denied
```powershell
# Run as administrator
```

---

## 📞 Support

For issues or questions:
1. Check the logs in `logs/` directory
2. Review `agent_status.json`
3. Check agent endpoint connections
4. Verify D drive accessibility

---

## 🔮 Future Enhancements

- [ ] Real-time agent communication
- [ ] Advanced pattern recognition
- [ ] Machine learning integration
- [ ] Distributed agent deployment
- [ ] Enhanced monitoring dashboard

---

**Last Updated:** 2025-10-26  
**Version:** 2.0.0  
**Status:** 🟢 Active

---

*"Hello! I'm BigDaddyG, your AI Orchestrator!"*
