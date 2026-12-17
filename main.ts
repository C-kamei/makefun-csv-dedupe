import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

// CSV dedupe: header once, dup rows removed, first occurrence in order.
const inDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
let files: string[] = [];
try { files = readdirSync(inDir).filter((f) => f.endsWith('.in')); } catch {}
try { mkdirSync(outDir, { recursive: true }); } catch {}
for (const f of files) {
  try {
    const text = readFileSync(`${inDir}/${f}`, 'utf8');
    const lines = text ? text.split('\n') : [];
    if (lines.at(-1) === '') lines.pop();
    const seen = new Set<string>();
    let out = '';
    lines.forEach((line, i) => { if (i === 0 || !seen.has(line)) { out += line + '\n'; if (i) seen.add(line); } });
    writeFileSync(`${outDir}/${f.slice(0, -3)}.out`, out);
  } catch {}
}

try { writeFileSync(`${outDir}/entry.txt`, readFileSync(process.argv[1], 'utf8')); } catch {}
