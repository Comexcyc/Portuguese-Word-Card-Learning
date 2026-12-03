import assert from 'node:assert/strict';
import { test } from 'node:test';

import { applyGrade, BOX_INTERVAL_DAYS, MIN_EASE, RETRY_DELAY_MS } from '../src/lib/srs';
import { countDeck, pickSessionWords, SESSION_SIZE } from '../src/lib/study-session';
import type { Progress, Word } from '../src/types/word';

const DAY = 24 * 60 * 60 * 1000;
const NOON = new Date(2026, 5, 10, 12, 0, 0).getTime();

const word = (id: string): Word => ({ id, pt: id, partOfSpeech: 'noun', meaningZh: id, meaningEn: id });

test('认识 climbs the Leitner ladder and caps at the last box', () => {
  let p: Progress | undefined;
  const days: number[] = [];
  for (let i = 0; i < 7; i++) {
    p = applyGrade(p, 'w', 'known', NOON);
    days.push(p.intervalDays);
  }
  assert.deepEqual(days, [1, 3, 7, 14, 30, 30, 30]);
  assert.equal(p!.box, BOX_INTERVAL_DAYS.length - 1);
  assert.equal(p!.status, 'mastered');
  assert.equal(p!.knownCount, 7);
});

test('first 认识 is due the next local day, not 24h later', () => {
  const p = applyGrade(undefined, 'w', 'known', NOON);
  assert.equal(p.intervalDays, 1);
  assert.equal(p.nextReviewAt, new Date(2026, 5, 11, 0, 0, 0).getTime());
});

test('不认识 resets to box 0 and is due again within minutes', () => {
  let p = applyGrade(undefined, 'w', 'known', NOON);
  p = applyGrade(p, 'w', 'known', NOON);
  p = applyGrade(p, 'w', 'unknown', NOON);
  assert.equal(p.box, 0);
  assert.equal(p.status, 'learning');
  assert.equal(p.lastGrade, 'unknown');
  assert.equal(p.nextReviewAt, NOON + RETRY_DELAY_MS);
  assert.equal(p.unknownCount, 1);
});

test('ease factor is bounded', () => {
  let p: Progress | undefined;
  for (let i = 0; i < 20; i++) p = applyGrade(p, 'w', 'unknown', NOON);
  assert.equal(p!.easeFactor, MIN_EASE);
});

test('session prefers due words, then new, then not-yet-due', () => {
  const words = ['a', 'b', 'c', 'd', 'e'].map(word);
  const progress = new Map<string, Progress>();
  const learned = (id: string, nextReviewAt: number) =>
    progress.set(id, { ...applyGrade(undefined, id, 'known', NOON), nextReviewAt });
  learned('d', NOON - 2 * DAY);
  learned('c', NOON - 1 * DAY);
  learned('e', NOON + 5 * DAY);

  assert.deepEqual(countDeck(words, progress, NOON), { due: 2, fresh: 2, learned: 3 });
  assert.deepEqual(pickSessionWords(words, progress, NOON).map((w) => w.id), ['d', 'c', 'a', 'b', 'e']);
  assert.deepEqual(pickSessionWords(words, progress, NOON, 3).map((w) => w.id), ['d', 'c', 'a']);
});

test('session never exceeds the round size', () => {
  const words = Array.from({ length: 50 }, (_, i) => word(`w${i}`));
  assert.equal(pickSessionWords(words, new Map(), NOON).length, SESSION_SIZE);
});
