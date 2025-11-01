# BigDaddyG/RawrZ Daemon Setup

## Overview
Three daemons need to be running simultaneously for the front-end to work properly:

1. **BigDaddyG Orchestrator** (Port 11440) - Main orchestration service
2. **BigDaddyG Assembly Server** (Port 11441) - Assembly model processing
3. **RawrZ Server** (Port 11442) - RawrZ model processing

## Quick Start

### Option 1: Start All Daemons at Once
Double-click `start-all-daemons.bat` to launch all three daemons in separate windows.

### Option 2: Start Individual Daemons
Run each script in a separate terminal:
- `start-daemon-1-orchestrator.bat` - Orchestrator
- `start-daemon-2-bigdaddyg.bat` - BigDaddyG Assembly
- `start-daemon-3-rawrz.bat` - RawrZ Server

## NASM Configuration
The BigDaddyG Assembly server requires NASM to be installed. If NASM is not in your system PATH, set the `NASM_PATH` environment variable:

```batch
set NASM_PATH=C:\Users\HiH8e\AppData\Local\bin\NASM\nasm.exe
```

Or modify the path in `servers/bigdaddyg-model-server.js` at line 36.

## Health Checks

After starting the daemons, verify they're running:

```powershell
# Check Orchestrator
curl http://localhost:11440/health

# Check BigDaddyG Assembly
curl http://localhost:11441/health

# Check RawrZ Server  
curl http://localhost:11442/health
```

## Troubleshooting

### "NASM not found" Error
1. Ensure NASM is installed at: `C:\Users\HiH8e\AppData\Local\bin\NASM\`
2. Set the `NASM_PATH` environment variable if installed elsewhere
3. Restart the BigDaddyG Assembly daemon

### "Port already in use" Error
1. Find the process using the port:
   ```powershell
   netstat -ano | findstr :11440
   netstat -ano | findstr :11441
   netstat -ano | findstr :11442
   ```
2. Kill the process if needed:
   ```powershell
   taskkill /PID <process_id> /F
   ```

### Daemons Won't Stay Running
- Make sure to run each daemon in its own terminal window
- Don't close the terminal windows while the daemons are running
- Use the batch files provided - they keep the windows open

## Production Deployment

For production environments, consider using:
- **PM2** (Node.js process manager): `npm install -g pm2`
- **Windows Service** wrappers like `node-windows`
- **Docker** containers for each daemon

## Environment Variables

```batch
# Ports (optional - defaults shown)
set MODEL_PORT_ASSEMBLY=11441
set MODEL_PORT_RAWZ=11442

# NASM Path (required if not in system PATH)
set NASM_PATH=C:\Users\HiH8e\AppData\Local\bin\NASM\nasm.exe
```
