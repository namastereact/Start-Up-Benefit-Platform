#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up StartupDeals Platform...\n');

// Function to run commands
function runCommand(command, cwd = process.cwd()) {
  try {
    console.log(`Running: ${command}`);
    execSync(command, { stdio: 'inherit', cwd });
    console.log('✅ Success!\n');
  } catch (error) {
    console.error(`❌ Error running command: ${command}`);
    console.error(error.message);
    process.exit(1);
  }
}

// Check if Node.js version is compatible
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
if (majorVersion < 18) {
  console.error('❌ Node.js version 18 or higher is required');
  console.error(`Current version: ${nodeVersion}`);
  process.exit(1);
}

console.log(`✅ Node.js version: ${nodeVersion}\n`);

// Install root dependencies
console.log('📦 Installing root dependencies...');
runCommand('npm install');

// Install backend dependencies
console.log('📦 Installing backend dependencies...');
runCommand('npm install', path.join(process.cwd(), 'backend'));

// Install frontend dependencies
console.log('📦 Installing frontend dependencies...');
runCommand('npm install --legacy-peer-deps', path.join(process.cwd(), 'frontend'));

// Check if .env files exist
const backendEnvPath = path.join(process.cwd(), 'backend', '.env');
const frontendEnvPath = path.join(process.cwd(), 'frontend', '.env.local');

if (!fs.existsSync(backendEnvPath)) {
  console.log('⚠️  Creating backend .env file...');
  const envContent = `NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/startup-benefits
JWT_SECRET=your_jwt_secret_key_here_change_in_production`;
  fs.writeFileSync(backendEnvPath, envContent);
  console.log('✅ Backend .env file created');
}

if (!fs.existsSync(frontendEnvPath)) {
  console.log('⚠️  Creating frontend .env.local file...');
  const envContent = `NEXT_PUBLIC_API_URL=http://localhost:5000/api`;
  fs.writeFileSync(frontendEnvPath, envContent);
  console.log('✅ Frontend .env.local file created');
}

console.log('\n🎉 Setup completed successfully!\n');
console.log('📋 Next steps:');
console.log('1. Make sure MongoDB is running');
console.log('2. Seed the database: npm run seed');
console.log('3. Start the application: npm run dev');
console.log('\n🌐 The application will be available at:');
console.log('   Frontend: http://localhost:3000');
console.log('   Backend:  http://localhost:5000');
console.log('\n📚 For more information, check the README.md file');