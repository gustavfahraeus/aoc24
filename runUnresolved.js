import { readdirSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

const unresolvedDir = './unresolved';

try {
  const dirs = readdirSync(unresolvedDir, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);

  if (dirs.length === 0) {
    console.log('No unresolved challenges found.');
    process.exit(0);
  }

  for (const dir of dirs) {
    const dirPath = join(unresolvedDir, dir);
    const files = readdirSync(dirPath)
      .filter(f => f.endsWith('.js'));
    
    for (const file of files) {
      const path = join(dirPath, file);
      console.log(`\n=== Running ${path} ===`);
      try {
        execSync(`npx tsx ${path}`, { stdio: 'inherit' });
      } catch (e) {
        console.error(`Failed: ${path}`);
      }
    }
  }
} catch (e) {
  console.error('Error reading unresolved directory:', e.message);
}
