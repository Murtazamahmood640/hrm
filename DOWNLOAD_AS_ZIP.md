# How to Download Entire Folder as ZIP

## SIMPLEST WAY (Recommended - 2 Minutes)

### Step 1: Go to GitHub
Click this link:
```
https://github.com/Murtazamahmood640/hrm/archive/refs/heads/electron-app-issues.zip
```

Your browser will automatically download the ZIP file!

---

## OR: Download from Website

### Step 1: Open GitHub
Go to: `https://github.com/Murtazamahmood640/hrm`

### Step 2: Click "electron-app-issues" Branch
Look at the top-left where it says "main" with a dropdown arrow
Click it and select: **electron-app-issues**

### Step 3: Click "Code" Button
Green button on the right side

### Step 4: Click "Download ZIP"
```
Code ▼
├─ Local
├─ HTTPS (copy link)
└─ Download ZIP ← CLICK HERE
```

Your browser downloads the ZIP file!

---

## Step 5: Extract the ZIP File

### On Windows:
1. Find the downloaded ZIP file (usually in Downloads folder)
2. Right-click on it
3. Select: **"Extract All..."**
4. Click "Extract"
5. A new folder `hrm` will appear

### On Mac:
1. Find the ZIP file in Downloads
2. Double-click it
3. It automatically extracts
4. Folder `hrm` will appear

### On Linux:
```bash
unzip electron-app-issues.zip
```

---

## Step 6: Open the Extracted Folder

After extraction, you'll have a folder like:
```
Downloads/hrm/
├── client/
├── server/
├── electron/
├── package.json
├── SIMPLE_SUMMARY.txt          ← Read this!
├── DOWNLOAD_AND_BUILD.md       ← Read this!
└── (many other files)
```

---

## Step 7: Open Command Prompt in This Folder

### On Windows:
1. Open File Explorer
2. Navigate to the extracted `hrm` folder
3. Click on the address bar (shows the path)
4. Type: `cmd`
5. Press Enter
6. Command Prompt opens in this folder ✓

OR:

1. Hold Shift
2. Right-click inside the `hrm` folder
3. Select: "Open PowerShell window here"

### On Mac/Linux:
1. Open Terminal
2. Type: `cd Downloads/hrm`
3. Press Enter

---

## Step 8: Run the Commands

Now you're in the right folder! Run these commands one by one:

```bash
npm install
```
Wait for it to finish...

```bash
cd server && npm install && cd ..
```
Wait for it to finish...

```bash
cd client && npm install && cd ..
```
Wait for it to finish...

```bash
cd electron && npm install && cd ..
```
Wait for it to finish...

```bash
npm run build:all
```
Wait 5-15 minutes...

---

## Step 9: Find Your Software

After building completes, your software is in:

```
hrm/electron/dist-electron/
```

You'll see:
- **ByThawkHR-Portable.exe** ← This is your software!
- ByThawkHR Setup 1.0.0.exe

---

## Where to Find Files

```
After extraction:
Downloads/hrm/
├── electron/
│   └── dist-electron/
│       ├── ByThawkHR-Portable.exe    ← YOUR FINAL SOFTWARE!
│       └── ByThawkHR Setup 1.0.0.exe
└── (other folders)
```

---

## Quick Visual Guide

```
Download ZIP
    ↓
Extract Folder
    ↓
Open Command Prompt in hrm/ folder
    ↓
Run: npm install
Run: cd server && npm install && cd ..
Run: cd client && npm install && cd ..
Run: cd electron && npm install && cd ..
Run: npm run build:all
    ↓
DONE! Software created in: hrm/electron/dist-electron/
    ↓
Copy ByThawkHR-Portable.exe to USB
    ↓
Give to employees
```

---

## Common Issues & Solutions

### Issue: "npm not found" or "npm is not recognized"
**Solution:** You need to install Node.js first
- Download from: https://nodejs.org/
- Install it (LTS version recommended)
- Restart Command Prompt
- Try again

### Issue: Can't find Command Prompt in folder
**Solution:** 
- Windows: Hold Shift + Right-click in folder → "Open PowerShell here"
- Mac: Drag folder to Terminal
- Linux: Open Terminal, type: `cd /path/to/folder`

### Issue: Stuck on npm install
**Solution:** 
- Wait 10-15 minutes (it's downloading files)
- Check your internet connection
- Don't close Command Prompt

### Issue: Can't find .exe file after building
**Solution:**
- Build may still be running
- Wait for "Build successful" message
- Check: hrm/electron/dist-electron/
- If still not there, run: `npm run build:all` again

---

## Quick Checklist

Before you start:
- [ ] Download the ZIP file
- [ ] Extract it
- [ ] Install Node.js (https://nodejs.org/)
- [ ] Have 5GB free space
- [ ] Have good internet

While building:
- [ ] Opened Command Prompt in main hrm/ folder
- [ ] Ran all 4 npm install commands
- [ ] Ran npm run build:all
- [ ] Waited for it to complete

After building:
- [ ] Found ByThawkHR-Portable.exe
- [ ] File is ~150-200 MB
- [ ] Ready to share!

---

## Support Documents

In the extracted `hrm` folder, you have:

- **SIMPLE_SUMMARY.txt** - Quick overview
- **DOWNLOAD_AND_BUILD.md** - Detailed guide
- **VISUAL_BUILD_GUIDE.txt** - With diagrams
- **USB_DISTRIBUTION.md** - How to share
- **TROUBLESHOOTING.md** - Fix problems
- **QUICK_REFERENCE.md** - One-page guide

---

## Next Steps After Download

1. Extract the ZIP
2. Read: **SIMPLE_SUMMARY.txt** (5 minutes)
3. Follow: The 3 main steps
4. Get: Your software
5. Share: With employees

---

## FAQ

**Q: Do I need Git?**
A: No! ZIP download doesn't need Git

**Q: How big is the download?**
A: ~50-100 MB (ZIP file)
After extraction: ~500 MB (before npm install)
After npm install: ~3-5 GB total

**Q: Can I pause and resume?**
A: Not recommended - let it run completely
Takes only 15-45 minutes total

**Q: Which .exe do I use?**
A: Use **ByThawkHR-Portable.exe** for USB/sharing
Use **Setup.exe** only if you want permanent installation

**Q: Can I run on Mac/Linux?**
A: Building works on all OS
The .exe is Windows-only
To run on Mac, build there too (different output)

---

## Done!

That's it! You now have:
- Downloaded the entire folder
- All source code
- All guides
- Ready to build

Follow the steps and your software will be ready in 15-45 minutes!
