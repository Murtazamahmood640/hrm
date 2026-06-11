# Troubleshooting Guide - White Screen Issue

## Diagnosis: Is It Really a White Screen?

### Check What You're Seeing
1. **Blank white screen** = App loaded but no content rendered
2. **Black/dark screen** = App window opened but nothing loaded
3. **No window at all** = App failed to start

---

## Solution 1: Check If Server is Running

The most common cause of white screens is that the **backend server isn't running**.

### On Your PC (Development):
```bash
# Terminal 1 - Start server
cd server
npm run dev
# Should say: "Server running on port 5000"

# Terminal 2 - Start client (if needed)
cd client
npm run dev
# Should say: "Local: http://localhost:5174"
```

### On Production (Employee PC):
1. Make sure server is running **before** launching the app
2. Server must be accessible from the employee's network
3. Check Windows Firewall: Port 5000 must be open

**To verify server is working:**
```bash
# From employee's PC, open browser and try:
http://YOUR_SERVER_IP:5000
# Should show API response, not error
```

---

## Solution 2: Enable Debug Mode

### In Electron App:
1. **Press `Ctrl+Shift+I`** to open Developer Tools
2. Go to **Console** tab
3. Look for any error messages
4. Report the errors to your developer

### Common Errors:

**Error: "Cannot GET /"**
- Server is running but wrong port
- Solution: Check server is on port 5000

**Error: "Failed to connect to localhost:5000"**
- Server not running
- Solution: Start the server first

**Error: "Cannot find module"**
- Dependencies not installed
- Solution: Run `npm install` in all folders

**Error: "Index.html not found"**
- Build files missing from `electron/app/`
- Solution: Run `npm run build:all` again

---

## Solution 3: Rebuild from Scratch

If white screen persists:

```bash
# 1. Clean everything
rm -r client/dist
rm -r electron/app
rm -r electron/dist-electron

# 2. Reinstall dependencies (if needed)
npm install
cd server && npm install && cd ..
cd client && npm install && cd ..
cd electron && npm install && cd ..

# 3. Rebuild
npm run build:all

# 4. Test
# - For dev: npm run dev
# - For prod: Run the installer
```

---

## Solution 4: Verify File Paths

The app needs these files in the right place:

```
electron/
├── app/                    ← Built React files should be here
│   ├── index.html         ← MUST EXIST
│   ├── assets/
│   └── ...
├── main.js
├── preload.js
└── splash.html            ← Should exist
```

### Check if files are there:
```bash
ls -la electron/app/
# Should show: index.html, assets/, etc.

ls -la electron/splash.html
# Should show: splash.html exists
```

### If missing:
```bash
# Copy built files
npm run copy:dist

# Or rebuild
npm run build:all
```

---

## Solution 5: Fix Server Configuration

If app opens but can't connect:

### Find Server's IP Address:

**On Windows (Server PC):**
```bash
ipconfig
# Look for "IPv4 Address" like 192.168.x.x
```

### Update Client Configuration:

```bash
cd client
echo "VITE_API_URL=http://YOUR_SERVER_IP:5000/api" > .env.local
cd ..
npm run build:all
```

Replace `YOUR_SERVER_IP` with actual IP from above.

---

## Solution 6: Check Dependencies

### Verify all dependencies installed:

```bash
# Check root
npm list | head -20

# Check server
cd server && npm list | head -10 && cd ..

# Check client
cd client && npm list | head -10 && cd ..

# Check electron
cd electron && npm list | head -10 && cd ..
```

Missing packages? Reinstall:
```bash
npm install
cd server && npm install && cd ..
cd client && npm install && cd ..
cd electron && npm install && cd ..
```

---

## Solution 7: Firewall Issues (Employee PC)

If only some employees have white screen:

### Check Firewall:
1. Windows Settings → Security → Firewall
2. Click "Allow an app through firewall"
3. Look for "ByThawkHR"
4. Make sure both Private and Public are checked

### Or temporarily disable:
```bash
# In PowerShell (as Administrator)
Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled $false

# Then test app
# Re-enable after testing
Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled $true
```

---

## Solution 8: Network Connectivity

If server is on different PC:

### Test connection from employee PC:
```bash
# In Command Prompt
ping YOUR_SERVER_IP
# Should get responses, not "timeout"

# Try connecting to server port
telnet YOUR_SERVER_IP 5000
# Should connect (window may appear blank)
```

### If can't reach server:
1. Check if server PC firewall blocks port 5000
2. Check if both PCs are on same network
3. Check if IP address is correct
4. Try using hostname instead: `http://SERVER_HOSTNAME:5000`

---

## Solution 9: Antivirus Issues

Some antivirus software blocks Electron apps:

### Check:
1. Disable antivirus temporarily
2. Try running app
3. If it works, add to antivirus whitelist:
   - `C:\Program Files\ByThawkHR\ByThawkHR.exe`
   - `http://localhost:5000`
   - `http://YOUR_SERVER_IP:5000`

---

## Solution 10: Windows Compatibility

### Supported: Windows 7+

**If using older Windows:**
```bash
# Check your Windows version
# Open: Settings → System → About
# Look for "Windows 10" or "Windows 11"
```

**If Windows version too old:**
- Update Windows
- Or ask IT team for newer PC

---

## Escalation Checklist

Before asking for help, verify:

- [ ] Server is running on your PC: `npm run dev:server`
- [ ] Client builds successfully: `npm run build:all`
- [ ] `electron/app/index.html` exists
- [ ] `electron/splash.html` exists
- [ ] No error messages in DevTools (Ctrl+Shift+I)
- [ ] Firewall isn't blocking port 5000
- [ ] Server IP is correct in `.env.local`
- [ ] All dependencies installed

If still failing, collect:
1. Screenshot of the white screen
2. Console output from DevTools (Ctrl+Shift+I)
3. Output of running `npm run build:all`
4. Server logs (what prints when you run `npm run dev:server`)

---

## Quick Fixes Summary

| Issue | Quick Fix |
|-------|-----------|
| White screen | Press Ctrl+Shift+I and check console for errors |
| Can't find server | Start server: `npm run dev:server` |
| Build fails | Clean: `rm -r client/dist electron/app && npm run build:all` |
| Missing files | Run: `npm run copy:dist` |
| Installer won't run | Run as Administrator |
| Employee can't connect | Check server IP in `.env.local` |
| Firewall blocking | Add ByThawkHR to firewall whitelist |

---

## Still Need Help?

1. Check the **DEPLOYMENT.md** for more details
2. Check **WHITESPACE_FIX_SUMMARY.md** for what was fixed
3. Look at **INSTALL.md** if it's an employee issue
4. Check the error logs in DevTools (Ctrl+Shift+I)
