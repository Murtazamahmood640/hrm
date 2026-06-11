# Portable USB Setup Guide

## Overview
This guide explains how to run ByThawkHR directly from a USB drive on any Windows PC without installation.

---

## Quick Start (For Employees)

### What You Need:
- USB drive (minimum 1GB free space)
- Windows PC (Windows 7 or newer)
- Internet connection (for server access)

### Steps:

1. **Get the Portable File**
   - Ask your admin for: `ByThawkHR-Portable.exe`
   - Copy it to your USB drive root folder

2. **Run on Any PC**
   - Plug USB into PC
   - Open USB drive in File Explorer
   - Double-click `ByThawkHR-Portable.exe`
   - App launches immediately!

3. **That's It!**
   - No installation needed
   - Works on any Windows PC
   - Data saved locally on that PC
   - Can use same USB on different PCs

---

## For Administrators/IT

### Building Portable Version

#### Command (from project root):
```bash
npm run build:all
```

#### Output Files Created:
```
electron/dist-electron/
├── ByThawkHR-Portable.exe    ← Use THIS for USB
└── ByThawkHR Setup 1.0.0.exe ← Traditional installer
```

### Distributing:

#### Option 1: Direct USB Distribution
```bash
# Copy portable executable to USB
Copy-Item "electron/dist-electron/ByThawkHR-Portable.exe" "D:\"
```

#### Option 2: Share via Cloud
- Upload `ByThawkHR-Portable.exe` to company cloud storage
- Employees download and copy to USB
- Or run directly from downloaded file (no USB needed)

#### Option 3: Create USB Master
```bash
# Create master USB with everything needed:
1. Format USB to NTFS
2. Copy ByThawkHR-Portable.exe to root
3. Duplicate for other employees
```

---

## How Portable Version Works

### No Installation Means:
- ✅ No admin rights required
- ✅ No registry modifications
- ✅ No system-wide dependencies
- ✅ Can run from any folder
- ✅ Safe to delete (just remove file)

### What Gets Saved:
- App settings → User's local AppData folder
- User sessions → Local database cache
- Preferences → User's local storage

### Why This Works:
The executable contains:
- Electron runtime
- Node.js runtime
- All app code
- All assets and resources

Everything needed is bundled together!

---

## File Sizes

| Type | Size |
|------|------|
| Portable Executable | ~150-200 MB |
| Installation Size | ~300-400 MB |
| USB Recommendation | 1 GB minimum |

**Note:** Use a USB 3.0 drive for better performance

---

## Common Questions

### Q: Can multiple people use the same USB?
**A:** Yes! The app runs from USB but saves settings to each PC locally.

### Q: What if I lose the USB?
**A:** No problem. Download the .exe from cloud storage and run it on any PC. Just need internet to connect to server.

### Q: Do I need internet?
**A:** For first launch, yes (to connect to server). After that, it depends on your app features.

### Q: Can I run from USB on Mac or Linux?
**A:** Currently Windows only. We can add Mac/Linux builds if needed.

### Q: What about data security?
**A:** 
- App data stored locally on each PC
- No sensitive data on USB drive itself
- Server connection is secure

### Q: How do I update the app?
**A:** 
- Admin creates new `ByThawkHR-Portable.exe`
- Employees copy new version to USB
- Or run both old and new versions (separate folders)

---

## Troubleshooting

### White screen on startup?
```
1. Check internet connection
2. Try running as Administrator
3. Check server is accessible
4. See TROUBLESHOOTING.md
```

### Slow startup from USB?
```
1. Use USB 3.0 drive (faster than USB 2.0)
2. Copy file to PC first, then run
3. Use SSD USB if available
```

### Missing DLL errors?
```
1. Ensure Windows is up to date
2. Download Visual C++ Redistributable
   https://support.microsoft.com/en-us/help/2977003
3. Reinstall the app
```

### App crashes immediately?
```
1. Open Command Prompt
2. Navigate to USB drive
3. Run: ByThawkHR-Portable.exe --verbose
4. Report error message
```

---

## Advanced Options

### Running from Command Line

```bash
# Run with verbose logging
ByThawkHR-Portable.exe --verbose

# Run and wait for exit
ByThawkHR-Portable.exe --norelaunch

# Debug mode
ByThawkHR-Portable.exe --inspect=5858
```

### Customizing After First Run

Users can modify:
- Server URL: Edit `%APPDATA%\ByThawkHR\.env.local`
- Preferences: Stored in app itself
- Theme: Via app settings menu

### Enterprise Deployment

For organizations deploying to many PCs:

1. **Create Master USB**
   - Copy portable exe to USB root
   - Add setup instructions
   - Pre-configure if needed

2. **Bulk Distribution**
   - Duplicate USB for each department
   - Provide to team leads
   - They distribute to their teams

3. **Auto-Updates (Optional)**
   - Can configure app to check for updates
   - Download new version automatically
   - Notify user when available

---

## File Structure on USB

```
USB Drive (D:, E:, etc.)
├── ByThawkHR-Portable.exe    (Main executable)
└── (Optional) README.txt      (Instructions for users)
```

That's it! Everything the app needs is inside the .exe file.

---

## Performance Tips

| Tip | Benefit |
|-----|---------|
| Use USB 3.0 drive | 10x faster than USB 2.0 |
| Copy to PC first | Faster startup and runtime |
| Use SSD USB | Fastest performance |
| Defragment USB | Better performance over time |
| Eject safely | Prevents corruption |

---

## Summary

**Portable Version = Maximum Simplicity**

```
Copy File → Plug in USB → Run → Works Immediately
No installation, no admin rights, no complications!
```

---

## Support

For issues:
1. Check TROUBLESHOOTING.md
2. Check INSTALL.md for more details
3. Contact your IT administrator
4. Check app logs in %APPDATA%\ByThawkHR\logs\

