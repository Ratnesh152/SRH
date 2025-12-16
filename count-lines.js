import { readdirSync, statSync, readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const extensions = ['.js', '.jsx', '.css', '.html'];
const exclude = ['node_modules', 'dist', 'build', '.git'];

function countLines(dir) {
  let total = 0;
  const items = readdirSync(dir);
  
  for (const item of items) {
    if (exclude.includes(item)) continue;
    const path = join(dir, item);
    const stat = statSync(path);
    
    if (stat.isDirectory()) {
      total += countLines(path);
    } else if (extensions.some(ext => item.endsWith(ext))) {
      total += readFileSync(path, 'utf-8').split('\n').length;
    }
  }
  return total;
}

const lines = countLines(__dirname);
writeFileSync(join(__dirname, 'src', 'lineCount.json'), JSON.stringify({ lines }));
console.log(`Total lines: ${lines}`);
