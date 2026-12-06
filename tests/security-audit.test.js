import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

console.log('----------------------------------------------------');
console.log('🔒 Cibin DevOps Portfolio: Security & Integrity Audit');
console.log('----------------------------------------------------');

let totalTests = 0;
let passedTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    passedTests++;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    process.exitCode = 1;
  }
}

// 1. Security Check: Forbidden files must NOT exist
console.log('\n[Phase 1] Checking for Prohibited Files (SRS Sec 10.3)...');
const prohibitedFiles = [
  '.env',
  '.env.production',
  '.env.local',
  'credentials.json',
  'cookies.json',
  'id_rsa',
  'private.key'
];

prohibitedFiles.forEach(file => {
  const filePath = path.join(projectRoot, file);
  assert(!fs.existsSync(filePath), `Prohibited file "${file}" is NOT present`);
});

// 2. Secret Scanning in Source Code
console.log('\n[Phase 2] Scanning Source Files for Leaked Credentials...');
const suspiciousPatterns = [
  /AKIA[0-9A-Z]{16}/, // AWS Access Key ID
  /-----BEGIN [A-Z]+ PRIVATE KEY-----/, // RSA/EC Private Keys
  /password\s*[:=]\s*['"][^'"]+['"]/i, // Hardcoded passwords
  /api_key\s*[:=]\s*['"][^'"]+['"]/i, // Hardcoded API keys
  /bearer\s+[a-zA-Z0-9_\-\.]{30,}/i // Bearer tokens
];

function scanDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') {
      continue;
    }
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanDir(fullPath);
    } else if (/\.(js|jsx|json|html|css|md|conf)$/.test(entry.name)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      suspiciousPatterns.forEach((pattern, pIdx) => {
        // Skip test file itself when testing patterns
        if (fullPath.includes('security-audit.test.js')) return;
        const match = content.match(pattern);
        assert(!match, `File "${path.relative(projectRoot, fullPath)}" has no secret pattern match (${pattern})`);
      });
    }
  }
}

scanDir(projectRoot);

// 3. Data Schema & Requirements Verification
console.log('\n[Phase 3] Validating SRS Profile and Project Schemas...');
const profileFile = path.join(projectRoot, 'src', 'data', 'profile.js');
assert(fs.existsSync(profileFile), 'profile.js exists');

const skillsFile = path.join(projectRoot, 'src', 'data', 'skills.js');
assert(fs.existsSync(skillsFile), 'skills.js exists');

const experienceFile = path.join(projectRoot, 'src', 'data', 'experience.js');
assert(fs.existsSync(experienceFile), 'experience.js exists');

const projectsFile = path.join(projectRoot, 'src', 'data', 'projects.js');
assert(fs.existsSync(projectsFile), 'projects.js exists');

// 4. DevOps Configurations Check
console.log('\n[Phase 4] Validating DevOps Infrastructure Artifacts...');
assert(fs.existsSync(path.join(projectRoot, 'Dockerfile')), 'Dockerfile exists');
assert(fs.existsSync(path.join(projectRoot, 'docker-compose.yml')), 'docker-compose.yml exists');
assert(fs.existsSync(path.join(projectRoot, 'Jenkinsfile')), 'Jenkinsfile exists');
assert(fs.existsSync(path.join(projectRoot, 'nginx', 'nginx.conf')), 'nginx/nginx.conf exists');
assert(fs.existsSync(path.join(projectRoot, '.gitignore')), '.gitignore exists');

console.log('\n----------------------------------------------------');
console.log(`Audit Completed: ${passedTests}/${totalTests} checks passed.`);
if (process.exitCode === 1) {
  console.error('❌ SECURITY AUDIT FAILED: Vulnerabilities or integrity issues detected.');
  process.exit(1);
} else {
  console.log('✅ ALL SECURITY AND INTEGRITY CHECKS PASSED.');
}
