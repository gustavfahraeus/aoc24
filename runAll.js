import { readdirSync } from 'fs';
import { join } from 'path';
import { execSync } from 'child_process';

const resolvedDir = './resolved';
const dirs = readdirSync(resolvedDir, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => d.name);

for (const dir of dirs) {
  const files = readdirSync(join(resolvedDir, dir))
    .filter(f => f.endsWith('.js'));
  
  for (const file of files) {
    const path = join(resolvedDir, dir, file);
    console.log(`\n=== Running ${path} ===`);
    try {
      execSync(`npx tsx ${path}`, { stdio: 'inherit' });
    } catch (e) {
      console.error(`Failed: ${path}`);
    }
  }
}