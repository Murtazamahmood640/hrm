# Installation Guide for Employees

## For Employees Receiving the App

### Easy Installation (Recommended)

1. **Run the installer** (Windows)
   - Get the `ByThawkHR Setup 1.0.0.exe` file from your IT team
   - Double-click to run the installer
   - Follow the prompts to complete installation
   - App will appear in Start Menu and on Desktop

2. **Launch the app**
   - Click the ByThawkHR shortcut on your desktop
   - Or search for "ByThawkHR" in Windows Start Menu
   - Log in with your credentials

**That's it!** No need to install anything else. All dependencies are included.

---

## For Developers Building the Installer

### Prerequisites

- **Node.js 16+** (Download from https://nodejs.org/)
- **Git** (optional, if cloning the repo)
- **Windows** (for building the Windows installer)

### Step-by-Step Build Instructions

#### 1. Clone/Download the Project
```bash
git clone <repo-url>
cd hrm
```

#### 2. Install All Dependencies
```bash
# Root dependencies
npm install

# Server dependencies
cd server
npm install
cd ..

# Client dependencies
cd client
npm install
cd ..

# Electron dependencies
cd electron
npm install
cd ..
```

#### 3. Configure the Server URL (if needed)
If your server will run on a different machine:

```bash
cd client
# Create .env.local file with:
echo VITE_API_URL=http://YOUR_SERVER_IP:5000/api > .env.local
cd ..
```

Replace `YOUR_SERVER_IP` with the actual IP address of your server machine.

#### 4. Build Everything
```bash
npm run build:all
```

This will:
- Build the React client
- Copy files to electron/app/
- Create the Windows installer

**The installer will be in:** `electron/dist-electron/ByThawkHR Setup 1.0.0.exe`

#### 5. Distribute the Installer
Send the `.exe` file to employees. They only need to:
1. Run the installer
2. Wait for installation to complete
3. Launch the app

---

## Troubleshooting

### Build Fails with "Client not found"
**Solution:**
```bash
# Make sure client was built
cd client
npm run build
cd ..
npm run copy:dist
```

### White Screen on Employee PC
**Causes & Solutions:**

1. **Server not running**
   - Start the backend server first
   - Check that server is accessible from employee's network

2. **Wrong server URL**
   - Make sure `VITE_API_URL` matches your server location
   - Use server's IP address, not `localhost`

3. **Files not included in build**
   - Delete `electron/app` folder
   - Run `npm run build:all` again
   - Check that `electron/app/index.html` exists

### Connection Error on Employee PC
1. Check firewall settings on server machine
2. Make sure port 5000 is open
3. Test connection: `ping YOUR_SERVER_IP` from employee's PC
4. Try connecting from browser: `http://YOUR_SERVER_IP:5000`

### Installer Won't Run
1. Make sure you're on Windows 7 or newer
2. Try running as Administrator
3. Check that antivirus isn't blocking it
4. Try disabling antivirus temporarily during install

---

## Development vs Production

### Development Mode
**For testing before building:**
```bash
npm run dev
```
- Runs server and client dev servers
- Client loads from `http://localhost:5174`
- Server API on `http://localhost:5000`

### Production Build
**For distributing to employees:**
```bash
npm run build:all
```
- Creates optimized build
- Bundles everything into installer
- All dependencies included

---

## Quick Commands Reference

```bash
# First time setup
npm run setup

# Development
npm run dev              # Start both server and client
npm run dev:server       # Start just backend
npm run dev:client       # Start just frontend

# Building
npm run build:client     # Build React app only
npm run build:electron   # Build installer only
npm run build:all        # Build everything (recommended)

# Running
npm run start:electron   # Start app from dev build
```

---

## Important Notes

✓ **For Employees:**
- Just run the `.exe` installer
- No need to install Node.js
- No command line needed
- All dependencies are included

✓ **For Developers:**
- Always run `npm run build:all` before distributing
- Test installer on another PC first
- Make sure server is accessible
- Use server IP, not `localhost`

---

## Still Having Issues?

1. Check the logs by pressing `Ctrl+Shift+I` in the app (Developer Tools)
2. Look in `DEPLOYMENT.md` for detailed troubleshooting
3. Check if backend server is running and accessible
4. Ensure all files are in the right locations after building
