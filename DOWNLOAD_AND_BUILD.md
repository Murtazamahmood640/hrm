# Download and Build Your App - Step by Step

## PART 1: Download the Entire Folder

### Option A: Using Git (Recommended)

**What you need:**
- Git installed on your PC (download from https://git-scm.com/)

**Steps:**

1. Open **Command Prompt** (Windows) or **Terminal** (Mac/Linux)
2. Go to where you want to save the folder:
   ```bash
   cd Desktop
   ```
   OR
   ```bash
   cd Documents
   ```

3. Clone the repository:
   ```bash
   git clone https://github.com/Murtazamahmood640/hrm.git
   ```

4. Go into the folder:
   ```bash
   cd hrm
   ```

5. Switch to the correct branch:
   ```bash
   git checkout electron-app-issues
   ```

**Done!** You now have the entire project folder.

---

### Option B: Download as ZIP (No Git Needed)

**Steps:**

1. Go to: https://github.com/Murtazamahmood640/hrm
2. Click the green **"Code"** button
3. Click **"Download ZIP"**
4. Extract the ZIP file to your desired location
5. Open the extracted folder

**Note:** ZIP downloads may not have all branches. Use Option A if possible.

---

## PART 2: Where to Run Commands

All commands are run from the **main project folder** (not subfolders).

**Example folder structure:**
```
C:\Users\YourName\Desktop\hrm          ← You run commands HERE
├── client/
├── server/
├── electron/
├── package.json
├── DOWNLOAD_AND_BUILD.md
└── (other files)
```

---

## PART 3: Building Your Software

### Step 1: Open Command Prompt in Project Folder

**On Windows:**
1. Open File Explorer
2. Navigate to your `hrm` folder
3. Type `cmd` in the address bar at the top
4. Press Enter
5. Command Prompt opens in that folder

**On Mac/Linux:**
1. Open Terminal
2. Type: `cd /path/to/hrm`
3. Press Enter

### Step 2: Check if Node.js is Installed

Type this command:
```bash
node --version
```

**If you see a version (like v18.0.0):**
- ✅ Node.js is installed, continue to Step 3

**If you get "not recognized" or "command not found":**
- ❌ Install Node.js from https://nodejs.org/ (download the LTS version)
- Then restart Command Prompt and try again

### Step 3: Install Dependencies

Run these commands **one by one** in your main project folder:

```bash
npm install
```

Wait for it to finish (may take 2-5 minutes)

Then:
```bash
cd server && npm install && cd ..
```

Then:
```bash
cd client && npm install && cd ..
```

Then:
```bash
cd electron && npm install && cd ..
```

**What you should see:** No red errors at the end. If there are errors, note them down.

### Step 4: Build Your Software

In the main project folder, run:

```bash
npm run build:all
```

**This will:**
1. Build your React app
2. Build your Electron app
3. Create the final `.exe` files

**Wait time:** 5-15 minutes depending on your PC speed

**You should see:** Green checkmarks or "Build successful" message at the end

---

## PART 4: Where to Find Your Software

After building, look in this folder:

```
C:\Users\YourName\Desktop\hrm\electron\dist-electron\
```

**You'll see these files:**

```
dist-electron/
├── ByThawkHR-Portable.exe          ← USE THIS ONE! (for USB)
├── ByThawkHR Setup 1.0.0.exe       ← Alternative (installer)
├── builder-effective-config.yaml
└── (other files)
```

---

## PART 5: Using Your Software

### For USB Distribution (Recommended):

1. Get a USB drive (4GB minimum)
2. Copy `ByThawkHR-Portable.exe` to the USB
3. Plug USB into any Windows PC
4. Double-click the `.exe` file
5. App runs immediately!

### For Direct Installation:

1. Use `ByThawkHR Setup 1.0.0.exe` instead
2. It installs to Program Files
3. Creates a Start Menu shortcut
4. Works like regular software

---

## Complete Command List

Here's all the commands in order (copy-paste ready):

```bash
# Navigate to your project folder first!
# Example: cd Desktop/hrm

# Install all dependencies
npm install
cd server && npm install && cd ..
cd client && npm install && cd ..
cd electron && npm install && cd ..

# Build the software
npm run build:all

# Done! Check: electron/dist-electron/
```

**Or as a one-liner:**
```bash
npm install && cd server && npm install && cd .. && cd client && npm install && cd .. && cd electron && npm install && cd .. && npm run build:all
```

---

## Troubleshooting

### Problem: "npm is not recognized"
**Solution:** Install Node.js from https://nodejs.org/ and restart Command Prompt

### Problem: Installation takes forever
**Solution:** This is normal, can take 5-10 minutes. Be patient.

### Problem: Build fails with errors
**Solution:** 
1. Make sure you're in the main project folder (not `electron/` folder)
2. Make sure all `npm install` commands completed successfully
3. Check that you have at least 2GB free disk space

### Problem: Can't find the `.exe` file
**Solution:** 
1. Make sure `npm run build:all` completed successfully
2. Check folder: `hrm/electron/dist-electron/`
3. Enable "Show hidden files" in File Explorer

### Problem: App shows white screen
**Solution:** This was fixed! The latest code handles all path issues. Make sure you're building from the latest `electron-app-issues` branch.

---

## Quick Reference

| Step | Command | Folder |
|------|---------|--------|
| 1 | `git clone ...` | Desktop/Documents |
| 2 | `cd hrm` | Desktop/Documents |
| 3 | `npm install` | hrm/ (main folder) |
| 4 | `cd server && npm install && cd ..` | hrm/ (main folder) |
| 5 | `cd client && npm install && cd ..` | hrm/ (main folder) |
| 6 | `cd electron && npm install && cd ..` | hrm/ (main folder) |
| 7 | `npm run build:all` | hrm/ (main folder) |
| Find | Check folder | `hrm/electron/dist-electron/` |

---

## Next Steps After Building

### Option 1: Use Portable Version (Recommended)
- Copy `ByThawkHR-Portable.exe` to USB
- Give to employees
- They run it directly

### Option 2: Use Installer Version
- Share `ByThawkHR Setup 1.0.0.exe`
- Employees run installer
- App installs to their PC

### Option 3: Share Both
- Give employees both options
- Portable for quick use
- Installer for permanent installation

---

## You're Ready!

You now know:
✅ How to download the folder
✅ Where to run commands
✅ Where to find your final software
✅ How to distribute it

**Next:** Follow the steps above and build your app!

Questions? Check `QUICKSTART.md` or `PORTABLE_USB_GUIDE.md` for more details.
