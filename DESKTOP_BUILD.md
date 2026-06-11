# ByThawkHR Desktop App — Build Guide

## Project Structure

```
bythawkhr/
├── client/          ← React + Vite frontend
├── server/          ← Express + MongoDB backend  
├── electron/        ← Electron desktop wrapper
│   ├── main.js      ← Main process (window, tray, updater)
│   ├── preload.js   ← Bridge: Electron ↔ React
│   ├── splash.html  ← Startup splash screen
│   ├── assets/
│   │   ├── icon.png       ← App icon (512×512 PNG)
│   │   └── tray-icon.png  ← Tray icon
│   └── package.json
└── package.json     ← Root orchestration scripts
```

---

## Step 1: Configure Backend URL

Before building, set your server URL in `client/.env`:

```env
VITE_API_URL=https://your-server.com
```

If you have a local office network server:
```env
VITE_API_URL=http://192.168.1.100:5000
```

> **Important:** The server must be accessible from employee computers.

---

## Step 2: Development Mode (Test Locally)

Run server + client together:
```bash
# Terminal 1 — Start backend
cd server && npm run dev

# Terminal 2 — Start frontend  
cd client && npm run dev

# Terminal 3 — Launch Electron (connects to Vite dev server)
cd electron && npm start
```

---

## Step 3: Build the Windows Installer (.exe)

```bash
# From the project root:

# 1. Build the React app
cd client && npm run build

# 2. Copy built files to electron/app folder
xcopy /E /I /Y client\dist electron\app\

# 3. Package into .exe installer
cd electron && npm run build
```

The installer will be created at:
```
electron/dist-electron/ByThawkHR Setup 1.0.0.exe
```

---

## Step 4: Distribute to Employees

1. Copy `ByThawkHR Setup 1.0.0.exe` to a shared drive or send via email
2. Employee double-clicks to install
3. App installs to `C:\Program Files\ByThawkHR\`
4. Desktop shortcut + Start Menu entry created automatically
5. App appears in "Add or Remove Programs"

---

## Auto-Updater Setup (Optional)

To push updates to all employees automatically:

1. Create a GitHub repository (private)
2. Add to `electron/package.json`:
   ```json
   "publish": {
     "provider": "github",
     "owner": "your-github-username",
     "repo": "bythawkhr-releases"
   }
   ```
3. Set environment variable: `GH_TOKEN=your_github_token`
4. Run `npm run build` — it publishes to GitHub Releases
5. All installed apps will auto-update silently

---

## What Employees See

| Feature | Description |
|---|---|
| 🖥️ Desktop window | Full app in native window |
| 🔔 Tray icon | Bottom-right corner, always accessible |
| 🔔 Notifications | Windows native alerts for tasks/leaves/tickets |
| 🚀 Auto-start | Optional: starts with Windows |
| ⚙️ Desktop settings | In sidebar → "Desktop App" |
| 🔄 Auto-updates | Silent background updates |

---

## Troubleshooting

**App won't connect to server:**
- Check `VITE_API_URL` in `.env` before building
- Ensure server is running and firewall allows port 5000

**Tray icon missing:**
- Ensure `electron/assets/icon.png` exists (512×512 PNG)

**Build fails:**
- Run `npm install` in the `electron/` folder first
- Make sure `client/dist/` exists (run `npm run build` in client first)
