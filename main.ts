// CSV dedupe: header once, first occurrence of each data row kept in order.
// Reads /input/<id>.in, writes /output/<id>.out; also self-copies to /output/entry.txt.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const inDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(outDir + '/entry.txt', readFileSync(new URL(import.meta.url), 'utf8'));
const name = readdirSync(inDir).find(f => f.endsWith('.in'));
if (name) {
  const lines = readFileSync(inDir + '/' + name, 'utf8').split('\n');
  if (lines.at(-1) === '') lines.pop();
  const seen = new Set();
  const out = [lines[0]];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!seen.has(line)) { seen.add(line); out.push(line); }
  }
  writeFileSync(outDir + '/' + name.slice(0, -3) + '.out', out.join('\n') + (lines.length ? '\n' : ''));
}
