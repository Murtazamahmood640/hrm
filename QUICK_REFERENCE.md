# Quick Reference Card

## USB App - What You Need to Know

---

## For You (Admin/Developer)

### 1. Build
```bash
npm run build:all
```

### 2. Files Created
```
electron/dist-electron/
├── ByThawkHR-Portable.exe     ← Use THIS!
└── ByThawkHR Setup 1.0.0.exe  ← OR this (installer)
```

### 3. Copy to USB
```bash
# Windows Command Prompt
copy "electron/dist-electron/ByThawkHR-Portable.exe" "E:\"
```

### 4. Done!
Give USB to employees. Done!

---

## For Employees

### 1. Get USB
### 2. Plug into PC
### 3. Open USB in File Explorer
### 4. Double-click `ByThawkHR-Portable.exe`
### 5. Wait 5-10 seconds
### 6. Use app!

---

## Key Facts

| What | Answer |
|------|--------|
| **Needs installation?** | NO |
| **Needs admin rights?** | NO |
| **Works from USB?** | YES |
| **Size** | ~150 MB |
| **Startup time** | 5-10 seconds |
| **Works offline?** | Depends on app |
| **Easy to share?** | YES |
| **Safe to delete?** | YES |

---

## Distribution Methods (Pick One)

### 1. USB Stick (Physical)
```
Easiest for in-office
Just copy file to USB
```

### 2. Email
```
For small teams
Send the .exe file
```

### 3. Cloud (Google Drive, OneDrive)
```
Best for remote teams
Upload, share link
```

### 4. Network Share
```
For large organizations
Copy to company server
```

---

## Troubleshooting (Quick)

| Problem | Solution |
|---------|----------|
| Won't start | Run as Administrator |
| Very slow | Use USB 3.0 or copy to PC |
| White screen | Wait longer or check internet |
| App crashes | Download VC++ from Microsoft |

---

## File Sizes

```
Portable.exe: 150-200 MB
Installer.exe: 250-300 MB
USB needed: 1 GB minimum
```

---

## Version History

Keep old versions by renaming:
```
ByThawkHR-Portable-v1.exe
ByThawkHR-Portable-v2.exe
ByThawkHR-Portable-v3.exe
```

---

## One-Liner Commands

```bash
# Build everything
npm run build:all

# Copy to USB (Windows)
copy "electron/dist-electron/ByThawkHR-Portable.exe" "E:\"

# Copy to USB (Mac/Linux if applicable)
cp electron/dist-electron/ByThawkHR-Portable.exe /Volumes/USB/
```

---

## Comparison: 2 Ways to Deploy

### Portable.exe (Recommended)
- Copy to USB → Works immediately
- No installation needed
- No admin rights needed
- Share via USB, email, cloud

### Setup.exe (Alternative)
- Run installer → Installs
- Professional installation
- Creates Start Menu shortcut
- Needs admin rights to install

**Use Portable for 95% of cases.**

---

## FAQ (Super Quick)

**Q: Where's the executable?**
A: `electron/dist-electron/ByThawkHR-Portable.exe`

**Q: Is it safe?**
A: Yes! It doesn't modify system files.

**Q: How do people use it?**
A: Plug USB, double-click, use.

**Q: How do I update?**
A: Build again, copy new file to USB.

**Q: Can multiple people use same USB?**
A: Yes! Their data stays on their PCs.

**Q: What about on Mac/Linux?**
A: Windows only. We can make other versions if needed.

---

## What's Inside the .exe

```
ByThawkHR-Portable.exe contains:
├── Electron runtime
├── Node.js runtime
├── Your app code
├── All assets
└── Everything needed!

Nothing else needs to be installed.
It's completely self-contained.
```

---

## Security Notes

- App runs in sandboxed environment
- No system registry modifications
- No system-wide dependencies
- User data stored locally on their PC
- Safe to run on shared computers

---

## Performance Tips

1. Use USB 3.0 (10x faster)
2. Copy app to PC first if possible
3. Close other apps
4. Update Windows

---

## Support

If something breaks:
1. Try running as Administrator
2. Check TROUBLESHOOTING.md
3. Check PORTABLE_USB_GUIDE.md
4. Contact your IT admin

---

## Remember

```
Copy .exe to USB → Done!

You don't need to:
- Install anything
- Configure anything  
- Set up anything
- Manage anything

Just copy file and run it!
```

---

## Key Commands Cheatsheet

```bash
# Development
npm run dev              # Start dev mode

# Building
npm run build:all       # Build everything (creates both .exe files)
npm run build:client    # Build React only
npm run build:electron  # Build Electron only

# Installation (first time only)
npm install             # Install root dependencies
cd server && npm install && cd ..     # Server deps
cd client && npm install && cd ..     # Client deps
cd electron && npm install && cd ..   # Electron deps
```

---

## Done!

**That's all you need to know.**

Build → Copy → Done! 

Your app now works on any Windows PC without installation!

