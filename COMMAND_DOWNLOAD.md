# Download Using Commands Only (No ZIP)

## Simplest Way - Single Command

If you have Git installed, just run this ONE command:

```bash
git clone https://github.com/Murtazamahmood640/hrm.git && cd hrm && git checkout electron-app-issues
```

Then follow the build steps below.

---

## Step-by-Step Commands

### Step 1: Download the Project

Open Command Prompt and run:

```bash
git clone https://github.com/Murtazamahmood640/hrm.git
```

This creates a folder named `hrm` with all the code.

### Step 2: Go Into the Folder

```bash
cd hrm
```

### Step 3: Switch to Correct Branch

```bash
git checkout electron-app-issues
```

### Step 4: Install Dependencies

Run these commands one by one:

```bash
npm install
```

Wait for it to complete, then:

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

### Step 5: Build Your Software

```bash
npm run build:all
```

Wait 5-15 minutes...

### Step 6: Find Your Software

Your software is at:
```
hrm/electron/dist-electron/ByThawkHR-Portable.exe
```

---

## If Git is Not Installed

Install Git first:
- Go to: https://git-scm.com/
- Download and install
- Then run the commands above

---

## All Commands in One Block (Copy-Paste Everything):

```bash
git clone https://github.com/Murtazamahmood640/hrm.git
cd hrm
git checkout electron-app-issues
npm install
cd server && npm install && cd ..
cd client && npm install && cd ..
cd electron && npm install && cd ..
npm run build:all
```

Wait for all to complete!

---

## Where Is My Software?

After `npm run build:all` completes, find it here:

```
hrm/electron/dist-electron/ByThawkHR-Portable.exe
```

Size: ~150-200 MB
That's your portable app!

---

## Timeline

- Download code: 1-2 minutes
- npm install: 5-15 minutes
- npm run build:all: 5-15 minutes
- **Total: 15-45 minutes**

---

## Troubleshooting

**Command not found: git**
- Install Git from https://git-scm.com/

**Command not found: npm**
- Install Node.js from https://nodejs.org/

**Still not working?**
- Make sure you're in the main `hrm` folder
- Run: `npm -v` and `git --version` to check if they're installed
- Restart Command Prompt after installing Git/Node.js
