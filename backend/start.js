const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = path.join(__dirname, '..');
const distIndex = path.join(rootDir, 'dist', 'index.html');

// Ensure the React build exists if the host only runs `npm start` without `npm run build`
if (!fs.existsSync(distIndex)) {
  console.log('dist/index.html not found — building frontend...');
  execSync('npm run build', { cwd: rootDir, stdio: 'inherit' });
}

require('./index.js');
