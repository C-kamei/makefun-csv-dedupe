import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const a = process.env.MAKEFUN_INPUT_DIR || '/input';
const b = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(b, { recursive: true });
for (const n of readdirSync(a)) {
  if (n.endsWith('.in')) writeFileSync(join(b, n.slice(0, -3) + '.out'), dedupe(readFileSync(join(a, n), 'utf8')));
}
writeFileSync(join(b, 'entry.txt'), readFileSync(new URL(import.meta.url), 'utf8'));
function dedupe(text: string): string {
  if(!text)return'';
  const nl0=text.indexOf('\n');
  const kept:string[]=[nl0<0?text:text.slice(0,nl0)];
  const seen=new Set<string>();
  let start=nl0<0?text.length:nl0+1;
  while(start<text.length){
    const nl=text.indexOf('\n',start);
    const line=text.slice(start,nl<0?text.length:nl);
    if(!seen.has(line)){seen.add(line);kept.push(line);}
    if(nl<0)break;
    start=nl+1;
  }
  return kept.join('\n')+'\n';
}
