/**
 * ByThawkHR — Electron Main Process
 * Handles: window creation, system tray, auto-updater,
 *          splash screen, auto-launch, offline detection
 */

const {
  app,
  BrowserWindow,
  Tray,
  Menu,
  shell,
  ipcMain,
  Notification,
  nativeImage,
  dialog,
  powerMonitor,
} = require('electron');

const path = require('path');
const { autoUpdater } = require('electron-updater');
const log = require('electron-log');
const Store = require('electron-store');

// ─── Config store (persists user preferences) ─────────────────────────────────
const store = new Store({
  defaults: {
    autoLaunch: false,
    minimizeToTray: true,
    windowBounds: { width: 1280, height: 800 },
    windowMaximized: false,
  },
});

// ─── Logging ──────────────────────────────────────────────────────────────────
log.transports.file.level = 'info';
autoUpdater.logger = log;
autoUpdater.logger.transports.file.level = 'info';

// ─── Globals ──────────────────────────────────────────────────────────────────
let mainWindow = null;
let splashWindow = null;
let tray = null;
let isQuitting = false;

// ─── Prevent multiple instances ───────────────────────────────────────────────
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.show();
      mainWindow.focus();
    }
  });
}

// ─── Paths ────────────────────────────────────────────────────────────────────
const isDev = !app.isPackaged;
const iconPath = path.join(__dirname, 'assets', 'icon.png');
const trayIconPath = path.join(__dirname, 'assets', 'tray-icon.png');

// Determine the correct path to the built app
let appPath;
if (isDev) {
  appPath = 'http://localhost:5174';
} else {
  // Try multiple possible locations for the built app
  const possiblePaths = [
    path.join(process.resourcesPath, 'app', 'index.html'),      // Standard electron-builder path
    path.join(__dirname, 'app', 'index.html'),                  // Relative to electron folder
    path.join(app.getAppPath(), 'dist', 'index.html'),          // Alternative location
  ];
  
  let foundPath = null;
  for (const checkPath of possiblePaths) {
    const fs = require('fs');
    if (fs.existsSync(checkPath)) {
      foundPath = checkPath;
      break;
    }
  }
  
  appPath = foundPath 
    ? `file://${foundPath}` 
    : `file://${possiblePaths[0]}`; // Fallback to standard path if none found
}

const appUrl = appPath;

// ─── Create Splash Screen ─────────────────────────────────────────────────────
function createSplash() {
  splashWindow = new BrowserWindow({
    width: 480,
    height: 300,
    transparent: true,
    frame: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: false,
    center: true,
    icon: iconPath,
    webPreferences: { nodeIntegration: false, contextIsolation: true },
  });
  splashWindow.loadFile(path.join(__dirname, 'splash.html'));
}

// ─── Create Main Window ───────────────────────────────────────────────────────
function createMainWindow() {
  const bounds = store.get('windowBounds');
  const wasMaximized = store.get('windowMaximized');

  mainWindow = new BrowserWindow({
    width: bounds.width,
    height: bounds.height,
    minWidth: 900,
    minHeight: 600,
    show: false,
    center: true,
    icon: iconPath,
    title: 'ByThawkHR',
    backgroundColor: '#0f172a',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      webSecurity: true,
    },
  });

  // Load the React app
  log.info(`Loading app from: ${appUrl}`);
  mainWindow.loadURL(appUrl).catch(err => {
    log.error('Failed to load app URL:', err);
    dialog.showErrorBox('App Loading Error', `Failed to load application from ${appUrl}. Check that all files are present.`);
  });

  // Handle any web content errors
  mainWindow.webContents.on('crashed', () => {
    log.error('Renderer process crashed');
    dialog.showErrorBox('Error', 'Application crashed. Please restart.');
  });

  mainWindow.webContents.on('render-process-gone', () => {
    log.error('Render process gone');
    dialog.showErrorBox('Error', 'Application process terminated unexpectedly.');
  });

  // Show after page loads (hide splash, show main)
  mainWindow.once('ready-to-show', () => {
    if (splashWindow && !splashWindow.isDestroyed()) {
      splashWindow.destroy();
      splashWindow = null;
    }
    if (wasMaximized) {
      mainWindow.maximize();
    } else {
      mainWindow.show();
    }
    mainWindow.focus();

    // Check for updates after 3 seconds (non-blocking)
    if (!isDev) {
      setTimeout(() => autoUpdater.checkForUpdatesAndNotify(), 3000);
    }
  });

  // Save window state on resize/move
  mainWindow.on('resize', saveWindowState);
  mainWindow.on('move', saveWindowState);
  mainWindow.on('maximize', () => store.set('windowMaximized', true));
  mainWindow.on('unmaximize', () => store.set('windowMaximized', false));

  // Minimize to tray instead of closing (if setting is on)
  mainWindow.on('close', (e) => {
    if (!isQuitting && store.get('minimizeToTray')) {
      e.preventDefault();
      mainWindow.hide();
      // Show tray notification once
      if (!store.get('trayHintShown')) {
        tray && tray.displayBalloon({
          iconType: 'info',
          title: 'ByThawkHR',
          content: 'App is still running in the system tray.',
        });
        store.set('trayHintShown', true);
      }
    }
  });

  // Open external links in browser
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  // Dev tools in development
  if (isDev) {
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  }
}

// ─── Save window size/position ────────────────────────────────────────────────
function saveWindowState() {
  if (mainWindow && !mainWindow.isMaximized()) {
    const bounds = mainWindow.getBounds();
    store.set('windowBounds', { width: bounds.width, height: bounds.height });
  }
}

// ─── System Tray ──────────────────────────────────────────────────────────────
function createTray() {
  const fs = require('fs');
  const resolvedTray = fs.existsSync(trayIconPath) ? trayIconPath : iconPath;
  const trayIcon = nativeImage.createFromPath(resolvedTray);

  tray = new Tray(trayIcon.resize({ width: 16, height: 16 }));
  tray.setToolTip('ByThawkHR');

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Open ByThawkHR',
      icon: trayIcon.resize({ width: 16, height: 16 }),
      click: () => {
        mainWindow.show();
        mainWindow.focus();
      },
    },
    { type: 'separator' },
    {
      label: 'Check for Updates',
      click: () => {
        if (!isDev) autoUpdater.checkForUpdatesAndNotify();
        else dialog.showMessageBox({ message: 'Running in dev mode — updates disabled.' });
      },
    },
    {
      label: 'Minimize to Tray on Close',
      type: 'checkbox',
      checked: store.get('minimizeToTray'),
      click: (item) => store.set('minimizeToTray', item.checked),
    },
    { type: 'separator' },
    {
      label: `Version ${app.getVersion()}`,
      enabled: false,
    },
    { type: 'separator' },
    {
      label: 'Quit ByThawkHR',
      click: () => {
        isQuitting = true;
        app.quit();
      },
    },
  ]);

  tray.setContextMenu(contextMenu);

  // Double-click tray icon to open
  tray.on('double-click', () => {
    mainWindow.show();
    mainWindow.focus();
  });
}

// ─── Auto Updater Events ────────────��─────────────────────────────────────────
autoUpdater.on('update-available', (info) => {
  log.info('Update available:', info.version);
  mainWindow && mainWindow.webContents.send('update-available', info.version);
});

autoUpdater.on('update-downloaded', (info) => {
  log.info('Update downloaded:', info.version);
  const choice = dialog.showMessageBoxSync({
    type: 'info',
    buttons: ['Restart Now', 'Later'],
    defaultId: 0,
    title: 'Update Ready',
    message: `ByThawkHR ${info.version} is ready to install.`,
    detail: 'Restart the app to apply the update.',
    icon: iconPath,
  });
  if (choice === 0) {
    isQuitting = true;
    autoUpdater.quitAndInstall();
  }
});

autoUpdater.on('error', (err) => {
  log.error('Auto-updater error:', err);
});

// ─── IPC Handlers (called from React via preload) ─────────────────────────────

// Send a native OS notification
ipcMain.on('notify', (_, { title, body, silent }) => {
  if (Notification.isSupported()) {
    new Notification({
      title,
      body,
      icon: iconPath,
      silent: !!silent,
    }).show();
  }
});

// Set auto-launch on Windows startup
ipcMain.handle('set-auto-launch', async (_, enabled) => {
  app.setLoginItemSettings({ openAtLogin: enabled, openAsHidden: false });
  store.set('autoLaunch', enabled);
  return true;
});

// Get auto-launch state
ipcMain.handle('get-auto-launch', () => {
  return store.get('autoLaunch');
});

// Get minimize-to-tray setting
ipcMain.handle('get-minimize-to-tray', () => store.get('minimizeToTray'));
ipcMain.handle('set-minimize-to-tray', (_, val) => {
  store.set('minimizeToTray', val);
  return true;
});

// Get app version
ipcMain.handle('get-app-version', () => app.getVersion());

// Trigger manual update check
ipcMain.handle('check-for-updates', async () => {
  if (isDev) return { isDev: true };
  try {
    const result = await autoUpdater.checkForUpdates();
    return { version: result?.updateInfo?.version };
  } catch (e) {
    return { error: e.message };
  }
});

// Minimize / maximize / close window controls (for custom titlebar if needed)
ipcMain.on('window-minimize', () => mainWindow && mainWindow.minimize());
ipcMain.on('window-maximize', () => {
  if (mainWindow) {
    mainWindow.isMaximized() ? mainWindow.unmaximize() : mainWindow.maximize();
  }
});
ipcMain.on('window-close', () => mainWindow && mainWindow.close());

// ─── App Lifecycle ────────────────────────────────────────────────────────────
app.whenReady().then(() => {
  createSplash();
  createTray();

  // Small delay so splash is visible
  setTimeout(() => {
    createMainWindow();
  }, 1500);

  // macOS: re-open window when clicking dock icon
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
    else if (mainWindow) mainWindow.show();
  });
});

app.on('before-quit', () => {
  isQuitting = true;
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
