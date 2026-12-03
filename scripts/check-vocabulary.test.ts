import assert from 'node:assert/strict';
import { test } from 'node:test';

import { WORD_EMOJI } from '../src/data/word-emoji';
import { words } from '../src/data/words';

const NEWER_THAN_UNICODE_13: Array<[number, number]> = [
  [0x1f6dd, 0x1f6df],
  [0x1f6fc, 0x1f6fc],
  [0x1f7f0, 0x1f7f0],
  [0x1fa7b, 0x1fa7c],
  [0x1faa9, 0x1faaf],
  [0x1fab7, 0x1fabf],
  [0x1fac3, 0x1facf],
  [0x1fad7, 0x1faff],
];

const BRAZILIAN_ONLY = [
  'ônibus', 'trem', 'celular', 'café da manhã', 'geladeira', 'moça', 'tela', 'banheiro', 'garçom', 'xícara', 'sorvete', 'suco',
];

test('vocabulary covers the expanded A1-B1 range with a solid upper-B1 share', () => {
  assert.ok(words.length >= 1500, `only ${words.length} words`);
  const count = (cefr: string) => words.filter((w) => w.cefr === cefr).length;
  assert.ok(count('A1') >= 400);
  assert.ok(count('A2') >= 550);
  assert.ok(count('B1') >= 400);
  for (const pos of ['noun', 'verb', 'adjective', 'adverb', 'other']) {
    assert.ok(words.some((w) => w.partOfSpeech === pos), `no ${pos}`);
  }
});

test('words are ordered A1 -> A2 -> B1', () => {
  const rank = { A1: 0, A2: 1, B1: 2 } as const;
  for (let i = 1; i < words.length; i++) {
    assert.ok(rank[words[i - 1].cefr] <= rank[words[i].cefr], `order breaks at ${words[i].id}`);
  }
});

test('everyday gaps are filled with pt-PT forms and no Brazilian-only lemmas', () => {
  const lemmas = new Set(words.map((w) => w.pt));
  for (const pt of ['comboio', 'autocarro', 'telemóvel', 'casa de banho', 'frigorífico', 'pequeno-almoço']) {
    assert.ok(lemmas.has(pt), `missing pt-PT lemma: ${pt}`);
  }
  for (const pt of BRAZILIAN_ONLY) assert.ok(!lemmas.has(pt), `Brazilian-only lemma: ${pt}`);
});

test('examples use pt-PT progressive form (estar a + infinitive), not the Brazilian gerund', () => {
  for (const w of words) {
    assert.ok(!/\b(estou|estás|está|estamos|estão|estava) \w+ndo\b/i.test(w.example ?? ''), `gerund in ${w.id}: ${w.example}`);
  }
});

test('emoji only use symbols supported since Unicode 13', () => {
  for (const [id, emoji] of WORD_EMOJI) {
    for (const symbol of emoji) {
      for (const char of symbol) {
        const cp = char.codePointAt(0)!;
        for (const [lo, hi] of NEWER_THAN_UNICODE_13) assert.ok(cp < lo || cp > hi, `${id}: emoji ${symbol} is newer than Unicode 13`);
      }
    }
  }
});
