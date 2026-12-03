import assert from 'node:assert/strict';
import { test } from 'node:test';

import { GRADES } from '../src/lib/grades';
import { applyGrade, BOX_INTERVAL_DAYS, MAX_EASE, MIN_EASE, RETRY_DELAY_MS } from '../src/lib/srs';
import { countDeck, createSession, gradeCurrent, pickSessionWords, SESSION_SIZE } from '../src/lib/study-session';
import type { Grade, Progress, Word } from '../src/types/word';

const DAY = 24 * 60 * 60 * 1000;
const NOON = new Date(2026, 5, 10, 12, 0, 0).getTime();

const word = (id: string): Word => ({ id, pt: id, partOfSpeech: 'noun', meaningZh: id, meaningEn: id });

function run(grades: Grade[], start?: Progress): Progress {
  return grades.reduce<Progress | undefined>((p, g) => applyGrade(p, 'w', g, NOON), start)!;
}

test('grade buttons cover the four levels, hardest first', () => {
  assert.deepEqual(GRADES.map((g) => g.grade), ['again', 'hard', 'good', 'easy']);
  assert.deepEqual(GRADES.map((g) => g.zh), ['完全不会', '有点印象', '比较熟', '很熟']);
});

test('比较熟 climbs the Leitner ladder and caps at the last box', () => {
  let p: Progress | undefined;
  const days: number[] = [];
  for (let i = 0; i < 7; i++) {
    p = applyGrade(p, 'w', 'good', NOON);
    days.push(p.intervalDays);
  }
  assert.deepEqual(days, [3, 7, 14, 30, 30, 30, 30]);
  assert.equal(p!.box, BOX_INTERVAL_DAYS.length - 1);
  assert.equal(p!.status, 'mastered');
  assert.equal(p!.knownCount, 7);
});

test('first review of a new word: harder grades come back sooner', () => {
  const next = (g: Grade) => applyGrade(undefined, 'w', g, NOON);
  assert.equal(next('again').nextReviewAt, NOON + RETRY_DELAY_MS);
  assert.equal(next('hard').intervalDays, 1);
  assert.equal(next('good').intervalDays, 3);
  assert.equal(next('easy').intervalDays, 7);
  assert.equal(next('hard').nextReviewAt, new Date(2026, 5, 11, 0, 0, 0).getTime());
});

test('intervals are ordered by grade from every box', () => {
  for (let box = 0; box <= 5; box++) {
    const start: Progress = { ...run(['good']), box, easeFactor: 2.5 };
    const at = (g: Grade) => applyGrade(start, 'w', g, NOON).nextReviewAt;
    assert.ok(at('again') <= at('hard'), `again <= hard at box ${box}`);
    assert.ok(at('hard') <= at('good'), `hard <= good at box ${box}`);
    assert.ok(at('good') <= at('easy'), `good <= easy at box ${box}`);
  }
});

test('有点印象 keeps the box and halves the interval', () => {
  const start = run(['good', 'good', 'good']); // box 4 (14 days) after 3 -> 7 -> 14
  assert.equal(start.box, 4);
  const p = applyGrade(start, 'w', 'hard', NOON);
  assert.equal(p.box, 4);
  assert.equal(p.intervalDays, 7);
  assert.equal(p.lastGrade, 'hard');
});

test('很熟 jumps two boxes and raises ease', () => {
  const start = run(['good']); // box 2
  const p = applyGrade(start, 'w', 'easy', NOON);
  assert.equal(p.box, 4);
  assert.ok(p.easeFactor > start.easeFactor);
  assert.ok(p.intervalDays > 14);
});

test('完全不会 resets to box 0 and is due again within minutes', () => {
  const p = run(['good', 'good', 'again']);
  assert.equal(p.box, 0);
  assert.equal(p.status, 'learning');
  assert.equal(p.lastGrade, 'again');
  assert.equal(p.nextReviewAt, NOON + RETRY_DELAY_MS);
  assert.equal(p.unknownCount, 1);
});

test('ease factor stays within bounds', () => {
  assert.equal(run(Array(20).fill('again')).easeFactor, MIN_EASE);
  assert.equal(run(Array(20).fill('easy')).easeFactor, MAX_EASE);
});

test('only 完全不会 requeues a card in the session', () => {
  const session = createSession(['a', 'b'].map(word));
  const missed = gradeCurrent(session, 'again');
  assert.deepEqual(missed.queue.map((w) => w.id), ['b', 'a']);
  assert.deepEqual(missed.missedIds, ['a']);
  for (const g of ['hard', 'good', 'easy'] as const) {
    const done = gradeCurrent(session, g);
    assert.deepEqual(done.queue.map((w) => w.id), ['b']);
    assert.equal(done.knownCount, 1);
  }
});

test('session prefers due words, then new, then not-yet-due', () => {
  const words = ['a', 'b', 'c', 'd', 'e'].map(word);
  const progress = new Map<string, Progress>();
  const learned = (id: string, nextReviewAt: number) =>
    progress.set(id, { ...applyGrade(undefined, id, 'good', NOON), nextReviewAt });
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
