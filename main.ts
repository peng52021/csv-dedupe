// Fastest CSV Dedupe Sprint in Node — the entry text is the program itself.
// main.ts hands in entry.txt: a short, correct, lean main.mjs that reads a CSV
// from /input/<id>.in and writes it deduplicated to /output/<id>.out.
import { mkdirSync, writeFileSync } from 'node:fs';

const program = `import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
mkdirSync('/output', { recursive: true });
for (const name of readdirSync('/input')) {
  if (!name.endsWith('.in')) continue;
  const lines = readFileSync('/input/' + name, 'utf8').split('\\n');
  if (lines[lines.length - 1] === '') lines.pop(); // one trailing empty line
  const seen = new Set();
  const kept = [];
  for (let i = 0; i < lines.length; i++) {
    if (i === 0 || !seen.has(lines[i])) { seen.add(lines[i]); kept.push(lines[i]); }
  }
  writeFileSync('/output/' + name.slice(0, -3) + '.out', kept.join('\\n') + '\\n');
}
`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(out + '/entry.txt', program);
console.log('Dedupe program written to', out + '/entry.txt', '(' + program.length + ' characters)');
