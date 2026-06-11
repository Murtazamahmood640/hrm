/**
 * Copy built client files to electron/app directory
 * This is cross-platform (works on Windows, Mac, Linux)
 */

const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, '..', 'client', 'dist');
const targetDir = path.join(__dirname, '..', 'electron', 'app');

console.log(`Copying from: ${sourceDir}`);
console.log(`Copying to: ${targetDir}`);

// Create target directory if it doesn't exist
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
  console.log(`Created directory: ${targetDir}`);
}

// Recursive copy function
function copyDirSync(src, dest) {
  if (!fs.existsSync(src)) {
    console.error(`Source directory does not exist: ${src}`);
    process.exit(1);
  }

  // Ensure destination exists
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  // Get all files and folders in source
  const items = fs.readdirSync(src);

  items.forEach(item => {
    const srcPath = path.join(src, item);
    const destPath = path.join(dest, item);
    const stat = fs.statSync(srcPath);

    if (stat.isDirectory()) {
      // Recursively copy directories
      copyDirSync(srcPath, destPath);
    } else {
      // Copy files
      fs.copyFileSync(srcPath, destPath);
      console.log(`Copied: ${item}`);
    }
  });
}

// Clean target directory first
function deleteDirSync(dirPath) {
  if (fs.existsSync(dirPath)) {
    fs.readdirSync(dirPath).forEach(file => {
      const filePath = path.join(dirPath, file);
      if (fs.lstatSync(filePath).isDirectory()) {
        deleteDirSync(filePath);
      } else {
        fs.unlinkSync(filePath);
      }
    });
    fs.rmdirSync(dirPath);
  }
}

console.log('Cleaning target directory...');
deleteDirSync(targetDir);
fs.mkdirSync(targetDir, { recursive: true });

console.log('Copying files...');
copyDirSync(sourceDir, targetDir);

console.log('✓ Build files copied successfully!');
