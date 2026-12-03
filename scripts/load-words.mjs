// Transpiles src/data/words with the project's TypeScript so plain Node scripts can import the vocabulary.
import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

export async function loadWordData() {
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
  return import(pathToFileURL(join(outDir, 'index.js')).href);
}
