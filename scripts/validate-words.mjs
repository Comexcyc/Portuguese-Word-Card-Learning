// Transpiles src/data/words with the project's TypeScript and checks the data.
import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

const srcDir = resolve('src/data/words');
const outDir = mkdtempSync(join(tmpdir(), 'words-'));
writeFileSync(join(outDir, 'package.json'), '{"type":"module"}');
for (const file of readdirSync(srcDir).filter((f) => f.endsWith('.ts'))) {
  const { outputText } = ts.transpileModule(readFileSync(join(srcDir, file), 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  });
  const js = outputText.replace(/from '(\.\/[\w-]+)'/g, "from '$1.js'");
  writeFileSync(join(outDir, file.replace(/\.ts$/, '.js')), js);
}

const { words } = await import(pathToFileURL(join(outDir, 'index.js')).href);
const errors = [];
const ids = new Set();
const keys = new Set();
const brazilianOnly = ['ônibus', 'trem', 'celular', 'café da manhã', 'geladeira', 'moça', 'tela', 'banheiro'];

for (const w of words) {
  if (ids.has(w.id)) errors.push(`duplicate id: ${w.id}`);
  ids.add(w.id);
  const key = `${w.pt}|${w.partOfSpeech}`;
  if (keys.has(key)) errors.push(`duplicate word+pos: ${key}`);
  keys.add(key);
  if (!w.pt || !w.meaningZh || !w.meaningEn) errors.push(`missing field: ${w.id}`);
  if (w.partOfSpeech === 'noun' && !w.article) errors.push(`noun without article: ${w.id}`);
  if (w.partOfSpeech !== 'noun' && w.article) errors.push(`article on non-noun: ${w.id}`);
  if (!w.example) errors.push(`missing example: ${w.id}`);
  if (brazilianOnly.includes(w.pt)) errors.push(`Brazilian-only form: ${w.pt}`);
}

const by = (f) => words.reduce((m, w) => ((m[f(w)] = (m[f(w)] ?? 0) + 1), m), {});
console.log(`${words.length} words`, by((w) => w.cefr), by((w) => w.partOfSpeech));
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
