# Pre-Release Checklist

Use this checklist before distributing the app to employees.

---

## Development & Testing

### Initial Setup
- [ ] Run `npm install` in root
- [ ] Run `npm install` in server/
- [ ] Run `npm install` in client/
- [ ] Run `npm install` in electron/
- [ ] All installations completed without errors

### Testing Development Build
- [ ] Run `npm run dev` successfully
- [ ] Server starts on localhost:5000
- [ ] Client loads on localhost:5174
- [ ] Can log in with test account
- [ ] All features work (attendance, projects, etc.)
- [ ] No console errors in DevTools

### Building for Production
- [ ] Run `npm run build:all`
- [ ] Build completes without errors
- [ ] Check `electron/app/index.html` exists
- [ ] Check `electron/app/assets/` folder exists
- [ ] Check `electron/dist-electron/ByThawkHR Setup 1.0.0.exe` exists

---

## Pre-Distribution Verification

### Installer Testing
- [ ] Run installer on a **different PC** (not your development machine)
- [ ] Installer completes without errors
- [ ] App appears in Start Menu
- [ ] App appears on Desktop
- [ ] App launches from shortcut
- [ ] No white screen on startup
- [ ] Splash screen displays correctly
- [ ] App loads within 10 seconds

### Application Testing (on Employee PC)
- [ ] App launches and loads fully
- [ ] Login page displays correctly
- [ ] Can log in with test credentials
- [ ] Dashboard displays without errors
- [ ] All features work:
  - [ ] Attendance check-in/out
  - [ ] Project management
  - [ ] Task assignment
  - [ ] Leave requests
  - [ ] Reports/Analytics
  - [ ] Any other key features
- [ ] No console errors (Ctrl+Shift+I)
- [ ] App closes cleanly

### Server Connectivity
- [ ] Backend server is running
- [ ] Server is accessible from employee PC
- [ ] App connects to server without errors
- [ ] All API calls work (data loads, changes save)
- [ ] If using remote server: IP address is correct

### Documentation Check
- [ ] README-FIXES.md is clear and complete
- [ ] QUICKSTART.md is concise and helpful
- [ ] DEPLOYMENT.md covers build process
- [ ] INSTALL.md is easy for employees to follow
- [ ] TROUBLESHOOTING.md has common issues
- [ ] WHITESPACE_FIX_SUMMARY.md explains changes

---

## Configuration & Network

### Server Configuration
- [ ] Server port (5000) is correct
- [ ] Server is accessible from employee networks
- [ ] Firewall allows connections on port 5000
- [ ] If remote server: DNS or IP is configured correctly
- [ ] `.env.local` has correct server URL

### Network Requirements
- [ ] All employees on same network as server (or can reach it)
- [ ] Network bandwidth sufficient for app
- [ ] No network proxies interfering with connections
- [ ] If VPN required: Document VPN setup steps

### File Paths
- [ ] electron/app/index.html exists
- [ ] electron/app/assets/ has required images
- [ ] electron/splash.html exists
- [ ] electron/preload.js exists
- [ ] electron/main.js has updated code

---

## Employee Distribution

### Installer Preparation
- [ ] Get the .exe file from: `electron/dist-electron/ByThawkHR Setup 1.0.0.exe`
- [ ] Copy .exe to distribution location
- [ ] Verify file size (~100-200MB typical)
- [ ] Verify file integrity (runs without corruption)

### Documentation for Employees
- [ ] INSTALL.md is in repository
- [ ] INSTALL.md has clear step-by-step instructions
- [ ] No technical jargon that employees won't understand
- [ ] Include login credentials or how to get them
- [ ] Include support contact information

### Communication
- [ ] Notify employees when app is ready
- [ ] Send INSTALL.md or similar simple instructions
- [ ] Ask them to run installer, not download code
- [ ] Provide support contact for issues
- [ ] Set expectations on rollout timeline

---

## Troubleshooting & Support

### Error Handling
- [ ] Error dialogs appear when app fails (not just white screen)
- [ ] Error messages are helpful (not cryptic)
- [ ] Logs are accessible (Ctrl+Shift+I in app)
- [ ] Common errors are documented

### Support Documentation
- [ ] TROUBLESHOOTING.md covers:
  - [ ] White screen issue
  - [ ] Server connection errors
  - [ ] Missing files
  - [ ] Firewall issues
  - [ ] Antivirus blocking
  - [ ] Network issues
- [ ] Solutions are step-by-step and clear
- [ ] Screenshots would be helpful (consider adding)

### Escalation Path
- [ ] Know who employees should contact for issues
- [ ] Have a process for collecting error logs
- [ ] Have a way to provide updates if bugs found

---

## Post-Release Monitoring

### First Week
- [ ] Monitor for reported issues
- [ ] Check that employees can access server
- [ ] Verify no widespread problems
- [ ] Collect feedback on installation process

### Ongoing
- [ ] Keep TROUBLESHOOTING.md updated with real issues
- [ ] Monitor server logs for errors
- [ ] Track app crashes in logs
- [ ] Plan for future updates/fixes

---

## Sign-Off Checklist

**I confirm that:**

- [ ] App has been tested on another PC
- [ ] No white screen or loading issues occur
- [ ] All features work as expected
- [ ] Documentation is complete and clear
- [ ] Employees know how to install
- [ ] Support process is in place
- [ ] I'm ready to distribute to employees

**Tester Name:** _____________________  
**Date:** _____________________  
**Installer Version:** 1.0.0  

---

## Notes for Future Reference

Use this section to document anything important for your next build:

```
Server IP: ________________________
Server Port: ________________________
Database Host: ________________________
Notes: ________________________
         ________________________
         ________________________
```

---

## Quick Commands Reminder

```bash
# Build installer
npm run build:all

# Installer location
electron/dist-electron/ByThawkHR Setup 1.0.0.exe

# Test on your machine
cd electron && npm start

# Check for errors
Ctrl+Shift+I (in running app)
```

---

**All checked? You're ready to distribute!** ✅
