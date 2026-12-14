import assert from 'node:assert/strict';
import { test } from 'node:test';

import { variantCoverageCount, variantEntries } from '../src/data/variants';
import { words } from '../src/data/words';

const BRAZILIAN_ONLY = [
  'ônibus',
  'trem',
  'celular',
  'café da manhã',
  'geladeira',
  'moça',
  'tela',
  'banheiro',
  'garçom',
  'xícara',
  'sorvete',
  'suco',
];

test('variants cover a solid curated subset of real deck lemmas', () => {
  const count = variantCoverageCount();
  assert.ok(count >= 80, `only ${count} lemmas with variants (want ≥ 80)`);
  assert.ok(count <= 170, `unexpectedly many variants: ${count} (curated aim ~80–150)`);
  assert.equal(variantEntries.length, count, 'duplicate wordId in variant entries');
});

test('every variant pack references a real word id and required fields', () => {
  const wordIds = new Set(words.map((w) => w.id));
  for (const pack of variantEntries) {
    assert.ok(wordIds.has(pack.wordId), `unknown word id: ${pack.wordId}`);
    assert.ok(pack.titleZh?.trim(), `missing titleZh: ${pack.wordId}`);
    assert.ok(pack.titleEn?.trim(), `missing titleEn: ${pack.wordId}`);
    assert.ok(['verb', 'noun', 'adjective', 'other'].includes(pack.kind), `bad kind: ${pack.wordId}`);
    assert.ok(pack.groups.length > 0, `no groups: ${pack.wordId}`);
    for (const group of pack.groups) {
      assert.ok(group.titleZh?.trim(), `group titleZh missing: ${pack.wordId}`);
      assert.ok(group.titleEn?.trim(), `group titleEn missing: ${pack.wordId}`);
      assert.ok(group.forms.length > 0, `empty group: ${pack.wordId}`);
      for (const form of group.forms) {
        assert.ok(form.label?.trim(), `form label missing: ${pack.wordId}`);
        assert.ok(form.pt?.trim(), `form pt missing: ${pack.wordId}`);
        if (form.audioWordId) {
          assert.ok(wordIds.has(form.audioWordId), `bad audioWordId ${form.audioWordId} on ${pack.wordId}`);
        }
        for (const banned of BRAZILIAN_ONLY) {
          assert.ok(!form.pt.includes(banned), `Brazilian-only form in ${pack.wordId}: ${form.pt}`);
        }
      }
    }
  }
});

test('variant kinds match the deck part of speech for curated lemmas', () => {
  const byId = new Map(words.map((w) => [w.id, w]));
  for (const pack of variantEntries) {
    const word = byId.get(pack.wordId)!;
    if (pack.kind === 'verb') assert.equal(word.partOfSpeech, 'verb', pack.wordId);
    if (pack.kind === 'noun') assert.equal(word.partOfSpeech, 'noun', pack.wordId);
    if (pack.kind === 'adjective') assert.equal(word.partOfSpeech, 'adjective', pack.wordId);
  }
});
