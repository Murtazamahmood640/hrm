# ByThawkHR Deployment Guide

## Why White Screen on Other PCs?

The white screen issue typically occurs because:
1. **Built files not included** - The React app needs to be built before packaging
2. **Missing dependencies** - node_modules not installed on the target PC
3. **Wrong file paths** - The app can't find the built files

## Solution: Build and Package Correctly

### Step 1: Install Dependencies (Do this once)

```bash
npm install
cd server && npm install && cd ..
cd client && npm install && cd ..
cd electron && npm install && cd ..
```

### Step 2: Build Everything

```bash
npm run build:all
```

This will:
1. Build the React client (`client/dist/`)
2. Copy files to `electron/app/`
3. Package the Electron app into an installer

### Step 3: Distribution

After `npm run build:all`, you'll find the installer in:
- **Windows**: `electron/dist-electron/ByThawkHR Setup 1.0.0.exe`

**On other PCs**, employees only need to:
1. Run the `.exe` installer
2. It will install all dependencies and files automatically
3. No need to install Node.js or run npm commands

## Important: Server Setup

The Electron app communicates with the backend server. Make sure:

1. **Server is running** before launching the app
   ```bash
   cd server && npm run dev
   ```

2. **Server is accessible** from all employee PCs
   - Check `client/src/api/axios.js` for the server URL
   - Default: `http://localhost:5000`
   - If server is on another machine, update the URL

3. **Network connectivity**
   - All employees must be able to reach the server
   - If on different networks, use server's IP address instead of `localhost`

## Troubleshooting

### White Screen / App Won't Load
1. Check that `electron/app/index.html` exists
2. Run `npm run build:all` again
3. Check Electron logs: Press `Ctrl+Shift+I` to open Developer Tools

### Server Connection Error
- Make sure backend server is running
- Check the API endpoint in `client/src/api/axios.js`
- Use the server's IP if employees are on different machines

### Dependencies Missing
- All dependencies are bundled in the installer
- Just distribute the `.exe` file from `electron/dist-electron/`

## Quick Checklist Before Distribution

- [ ] Run `npm run build:all` successfully
- [ ] Check `electron/app/index.html` exists
- [ ] Test the installer on another PC
- [ ] Server is running and accessible
- [ ] All employees can reach the server
- [ ] Distribute only the `.exe` file from `electron/dist-electron/`

## If You Need to Rebuild

```bash
# Clean build
rm -r client/dist electron/app electron/dist-electron

# Rebuild everything
npm run build:all
```

## Development vs Production

- **Development**: `npm run dev` (runs client dev server on localhost:5174)
- **Production**: Run the `.exe` installer (uses bundled files)
