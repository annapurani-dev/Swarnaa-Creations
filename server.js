import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distIndex = path.join(__dirname, 'dist', 'index.html');

// Ensure the React build exists if the host starts directly without a build step
if (!fs.existsSync(distIndex)) {
  console.log('dist/index.html not found — building frontend...');
  execSync('npm run build', { cwd: __dirname, stdio: 'inherit' });
}

const require = createRequire(import.meta.url);
require('./backend/index.js');
