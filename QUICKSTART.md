# Quick Start Guide

## First Time Setup (5 minutes)

```bash
# 1. Install all dependencies
npm install

# 2. Install dependencies in each folder
cd server && npm install && cd ..
cd client && npm install && cd ..
cd electron && npm install && cd ..

# 3. Start development servers
npm run dev
```

Server will be on: http://localhost:5000  
Client will be on: http://localhost:5174

---

## Building for Distribution

```bash
# Build everything at once
npm run build:all
```

**Outputs Created:**
- `ByThawkHR-Portable.exe` - Copy to USB, run directly (NO installation needed)
- `ByThawkHR Setup 1.0.0.exe` - Traditional installer (installs to Program Files)

**Which one to use?**
- **Portable** → For USB drives or easy sharing (recommended for most cases)
- **Installer** → For permanent installation on company PCs

---

## Development Commands

```bash
# Start both server and client
npm run dev

# Start just the server
npm run dev:server

# Start just the client
npm run dev:client

# Build client only
npm run build:client

# Build Electron only
npm run build:electron

# Start Electron dev version
npm run start:electron

# Interactive setup for your network
npm run setup
```

---

## Project Structure

```
hrm/
├── server/          # Node.js backend (Port 5000)
├── client/          # React frontend (Port 5174)
├── electron/        # Electron desktop app
├── scripts/         # Build scripts
├── DEPLOYMENT.md    # Detailed deployment guide
├── INSTALL.md       # Employee installation guide
└── QUICKSTART.md    # This file
```

---

## Common Workflows

### 1. Development (Test locally)
```bash
npm run dev
# Open http://localhost:5174 in browser
# Or run: cd electron && npm start
```

### 2. Build for Release
```bash
npm run build:all
# Creates: electron/dist-electron/ByThawkHR Setup 1.0.0.exe
```

### 3. Test Installer
```bash
# On a different PC or VM
# Run: ByThawkHR Setup 1.0.0.exe
# Should install and run without errors
```

### 4. Change Server URL
```bash
cd client
echo "VITE_API_URL=http://YOUR_IP:5000/api" > .env.local
cd ..
npm run build:all
```

---

## Debugging

### Electron White Screen
1. Press `Ctrl+Shift+I` to open DevTools
2. Check console for errors
3. Check that `electron/app/index.html` exists
4. Verify server is running

### Build Fails
```bash
# Clean everything and rebuild
rm -r client/dist electron/app electron/dist-electron
npm run build:all
```

### Server Connection Error
```bash
# Make sure server is running
npm run dev:server

# Check server is responding
curl http://localhost:5000/api
```

---

## Need More Info?

- **Detailed deployment guide**: See `DEPLOYMENT.md`
- **Employee installation**: See `INSTALL.md`
- **What was fixed**: See `WHITESPACE_FIX_SUMMARY.md`
