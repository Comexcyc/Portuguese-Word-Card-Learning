import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';

import { words } from '../src/data/words';

// src/data/audio-clips.ts is generated and calls Metro's require() on mp3s, so read it as text instead of importing it.
function clipIds(constName: string): Map<string, string> {
  const source = readFileSync('src/data/audio-clips.ts', 'utf8');
  const block = source.split(`export const ${constName}`)[1]?.split('};')[0] ?? '';
  return new Map([...block.matchAll(/'([^']+)': require\('\.\.\/\.\.\/([^']+)'\)/g)].map((m) => [m[1], m[2]]));
}

test('every word has a bundled lemma clip and example clip', () => {
  const wordClips = clipIds('wordClips');
  const exampleClips = clipIds('exampleClips');
  assert.deepEqual(words.filter((w) => !wordClips.has(w.id)).map((w) => w.id), []);
  assert.deepEqual(words.filter((w) => w.example && !exampleClips.has(w.id)).map((w) => w.id), []);
});

test('clip files exist, are non-trivial, and the manifest matches', () => {
  const manifest = JSON.parse(readFileSync('assets/audio/manifest.json', 'utf8'));
  for (const [folder, constName] of [
    ['words', 'wordClips'],
    ['examples', 'exampleClips'],
  ] as const) {
    const clips = clipIds(constName);
    assert.deepEqual(Object.keys(manifest[folder]).sort(), [...clips.keys()].sort());
    for (const [id, file] of clips) {
      assert.equal(file, `assets/audio/${folder}/${id}.mp3`);
      assert.ok(existsSync(file), `missing ${file}`);
      assert.ok(statSync(file).size > 500, `suspiciously small ${file}`);
    }
  }
});
