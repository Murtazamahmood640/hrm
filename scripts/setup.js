#!/usr/bin/env node

/**
 * Interactive setup script for ByThawkHR
 * Helps configure the application for first-time use
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(prompt) {
  return new Promise(resolve => {
    rl.question(prompt, resolve);
  });
}

async function setup() {
  console.log('\n╔═══════════════════════════════════════╗');
  console.log('║   ByThawkHR - First Time Setup       ║');
  console.log('╚═══════════════════════════════════════╝\n');

  // Ask about server location
  console.log('Where is your backend server running?');
  console.log('1. localhost:5000 (local development)');
  console.log('2. Custom IP/hostname\n');

  const choice = await question('Select (1 or 2): ');
  let apiUrl = 'http://localhost:5000/api';

  if (choice === '2') {
    const ip = await question('Enter server IP or hostname (e.g., 192.168.1.100): ');
    const port = await question('Enter server port (default 5000): ') || '5000';
    apiUrl = `http://${ip}:${port}/api`;
  }

  // Create .env.local file for client
  const envContent = `VITE_API_URL=${apiUrl}\n`;
  const envPath = path.join(__dirname, '..', 'client', '.env.local');

  fs.writeFileSync(envPath, envContent);
  console.log(`\n✓ Created ${envPath}`);
  console.log(`✓ API URL set to: ${apiUrl}`);

  console.log('\n═══════════════════════════════════════');
  console.log('Setup complete! Next steps:\n');
  console.log('1. Install dependencies:');
  console.log('   npm install\n');
  console.log('2. Start development (if running locally):');
  console.log('   npm run dev\n');
  console.log('3. Or build for production:');
  console.log('   npm run build:all\n');
  console.log('═══════════════════════════════════════\n');

  rl.close();
}

setup().catch(err => {
  console.error('Setup failed:', err);
  process.exit(1);
});
