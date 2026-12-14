import assert from 'node:assert/strict';
import { test } from 'node:test';

import palette from '../src/data/pictogram-colors.json';
import drawings from '../src/data/pictograms.json';
import { decks } from '../src/lib/decks';
import { WORD_EMOJI } from '../src/data/word-emoji';
import { SCENES, words } from '../src/data/words';
import { getWordVisual } from '../src/lib/word-visual';
import type { Word } from '../src/types/word';

test('every starter word has a hand-picked emoji scene of 1-3 symbols', () => {
  for (const word of words) {
    const visual = getWordVisual(word);
    assert.equal(visual.source, 'word', `no emoji for ${word.id}`);
    assert.ok(visual.emoji.length >= 1 && visual.emoji.length <= 3, `${word.id}: ${visual.emoji.length} emoji`);
  }
});

test('emoji table has no entries for unknown word ids', () => {
  const ids = new Set(words.map((w) => w.id));
  for (const id of WORD_EMOJI.keys()) assert.ok(ids.has(id), `unknown word id in emoji table: ${id}`);
});

test('scene words share their scene colours and pattern', () => {
  for (const scene of SCENES) {
    const visuals = words.filter((w) => w.scene === scene.id).map(getWordVisual);
    assert.ok(visuals.length > 0, scene.id);
    assert.equal(new Set(visuals.map((v) => v.pattern)).size, 1, `${scene.id} mixes patterns`);
    assert.ok(visuals.every((v) => v.tint === scene.tint && v.accent === scene.accent));
  }
});

test('motif follows part of speech and unknown words fall back to defaults', () => {
  const base: Word = { id: 'x', pt: 'x', partOfSpeech: 'verb', meaningZh: 'x', meaningEn: 'x' };
  assert.equal(getWordVisual(base).motif, 'action');
  assert.equal(getWordVisual({ ...base, partOfSpeech: 'adjective' }).motif, 'quality');
  assert.equal(getWordVisual({ ...base, partOfSpeech: 'adverb' }).motif, 'symbol');
  const fallback = getWordVisual({ ...base, partOfSpeech: 'noun', scene: 'food' as never });
  assert.equal(fallback.source, 'fallback');
  assert.equal(fallback.emoji.length, 1);
  const inScene = getWordVisual({ ...base, scene: 'restaurant' });
  assert.equal(inScene.source, 'fallback');
  assert.equal(inScene.emoji[0], '🍽️');
});

test('all card and deck pictograms have local shapes and both palettes', () => {
  const keys = new Set([...decks.map(d => d.emoji), ...Array.from(WORD_EMOJI.values()).flat(), '🔊', '🔈']);
  for (const key of keys) {
    const xml = (drawings as Record<string, string>)[key];
    assert.ok(xml, 'missing illustration ' + key);
    for (const [, token] of xml.matchAll(/@([A-Z])/g)) {
      assert.ok(token in palette.light && token in palette.dark, key + ' missing ' + token);
    }
  }
});
