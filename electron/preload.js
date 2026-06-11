/**
 * ByThawkHR — Preload Script
 * Safely exposes Electron APIs to the React app via contextBridge.
 * React can access these via window.electronAPI.*
 */

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {

  // ── Check if running inside Electron ──────────────────────────────────────
  isElectron: true,

  // ── App info ──────────────────────────────────────────────────────────────
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),

  // ── Native OS Notifications ───────────────────────────────────────────────
  // Call from React: window.electronAPI.notify({ title: 'Task Assigned', body: 'Review Q4 report' })
  notify: (options) => ipcRenderer.send('notify', options),

  // ── Auto-launch (start with Windows) ─────────────────────────────────────
  getAutoLaunch: () => ipcRenderer.invoke('get-auto-launch'),
  setAutoLaunch: (enabled) => ipcRenderer.invoke('set-auto-launch', enabled),

  // ── Minimize to tray setting ──────────────────────────────────────────────
  getMinimizeToTray: () => ipcRenderer.invoke('get-minimize-to-tray'),
  setMinimizeToTray: (val) => ipcRenderer.invoke('set-minimize-to-tray', val),

  // ── Updates ───────────────────────────────────────────────────────────────
  checkForUpdates: () => ipcRenderer.invoke('check-for-updates'),
  onUpdateAvailable: (callback) => {
    ipcRenderer.on('update-available', (_, version) => callback(version));
  },

  // ── Window controls (for custom titlebar) ─────────────────────────────────
  minimizeWindow: () => ipcRenderer.send('window-minimize'),
  maximizeWindow: () => ipcRenderer.send('window-maximize'),
  closeWindow: () => ipcRenderer.send('window-close'),
});
