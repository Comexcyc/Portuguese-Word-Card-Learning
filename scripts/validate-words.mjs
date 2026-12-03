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

const { words, SCENES, sceneWordIdLists } = await import(pathToFileURL(join(outDir, 'index.js')).href);
const errors = [];
const ids = new Set();
const keys = new Set();
const brazilianOnly = [
  'ônibus', 'trem', 'celular', 'café da manhã', 'geladeira', 'moça', 'tela', 'banheiro', 'garçom', 'xícara', 'sorvete', 'suco',
];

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
  if (!w.exampleZh?.trim()) errors.push(`missing exampleZh: ${w.id}`);
  if (!w.exampleEn?.trim()) errors.push(`missing exampleEn: ${w.id}`);
  if (w.exampleZh && !/[\u4e00-\u9fff]/.test(w.exampleZh)) errors.push(`exampleZh has no Chinese characters: ${w.id}`);
  if (w.exampleEn && /[\u4e00-\u9fff]/.test(w.exampleEn)) errors.push(`exampleEn contains Chinese characters: ${w.id}`);
  if (w.exampleEn && w.exampleEn === w.example) errors.push(`exampleEn identical to Portuguese example: ${w.id}`);
  if (brazilianOnly.includes(w.pt)) errors.push(`Brazilian-only form: ${w.pt}`);
  if (/\b(estou|estás|está|estamos|estão|estava) \w+ndo\b/i.test(w.example ?? '')) errors.push(`Brazilian gerund in example: ${w.id}`);
  if (!['A1', 'A2', 'B1'].includes(w.cefr)) errors.push(`bad CEFR level: ${w.id}`);
}

const MIN_SCENE_WORDS = 10;
const wordIds = new Set(words.map((w) => w.id));
const sceneIds = new Set(SCENES.map((s) => s.id));
const sceneOfId = new Map();
for (const [scene, list] of Object.entries(sceneWordIdLists)) {
  if (!sceneIds.has(scene)) errors.push(`scene list without definition: ${scene}`);
  for (const id of list) {
    if (!wordIds.has(id)) errors.push(`scene ${scene}: unknown word id ${id}`);
    if (sceneOfId.has(id)) errors.push(`word ${id} in two scenes: ${sceneOfId.get(id)}, ${scene}`);
    sceneOfId.set(id, scene);
  }
}
for (const scene of SCENES) {
  const list = sceneWordIdLists[scene.id] ?? [];
  if (list.length < MIN_SCENE_WORDS) errors.push(`scene ${scene.id} has ${list.length} words (min ${MIN_SCENE_WORDS})`);
  if (!scene.zh || !scene.pt || !scene.emoji) errors.push(`scene ${scene.id} missing label`);
}
for (const w of words) {
  if (w.scene !== sceneOfId.get(w.id)) errors.push(`scene tag mismatch: ${w.id}`);
}

const by = (f) => words.reduce((m, w) => ((m[f(w)] = (m[f(w)] ?? 0) + 1), m), {});
console.log(`${words.length} words`, by((w) => w.cefr), by((w) => w.partOfSpeech));
const sceneCounts = SCENES.map((s) => `${s.id}=${words.filter((w) => w.scene === s.id).length}`);
console.log(`scenes: ${sceneCounts.join(' ')} general=${words.filter((w) => !w.scene).length}`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
