import assert from 'node:assert/strict';
import { test } from 'node:test';

import { GRADES } from '../src/lib/grades';
import {
  __resetProgressStoreForTests,
  loadProgress,
  recordGrade,
  type ProgressStore,
} from '../src/lib/progress-store';
import { applyGrade, BOX_INTERVAL_DAYS, isDue, MAX_EASE, MIN_EASE, RETRY_DELAY_MS } from '../src/lib/srs';
import {
  countDeck,
  countDue,
  createSession,
  deferCurrent,
  gradeCurrent,
  handledCount,
  isComplete,
  pickFreshWords,
  pickReviewWords,
  pickSessionWords,
  retryCurrent,
  SESSION_SIZE,
} from '../src/lib/study-session';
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
  assert.equal(missed.failCounts.a, 1);
  assert.equal(missed.awaitingDeferChoice, false);
  for (const g of ['hard', 'good', 'easy'] as const) {
    const done = gradeCurrent(session, g);
    assert.deepEqual(done.queue.map((w) => w.id), ['b']);
    assert.equal(done.knownCount, 1);
  }
});

test('first 完全不会 requeues; second offers defer choice', () => {
  let session = createSession(['a', 'b', 'c'].map(word));
  session = gradeCurrent(session, 'again'); // a → end
  assert.deepEqual(session.queue.map((w) => w.id), ['b', 'c', 'a']);
  assert.equal(session.awaitingDeferChoice, false);

  session = gradeCurrent(session, 'good'); // b done
  session = gradeCurrent(session, 'good'); // c done
  assert.deepEqual(session.queue.map((w) => w.id), ['a']);

  session = gradeCurrent(session, 'again'); // second fail on a
  assert.equal(session.awaitingDeferChoice, true);
  assert.equal(session.failCounts.a, 2);
  assert.deepEqual(session.queue.map((w) => w.id), ['a']);
  assert.equal(handledCount(session), 2);
});

test('本轮再试一次 requeues; next fail shows choice again', () => {
  let session = createSession(['a', 'b'].map(word));
  session = gradeCurrent(session, 'again'); // a fail #1
  session = gradeCurrent(session, 'good'); // b done → queue [a]
  session = gradeCurrent(session, 'again'); // a fail #2 → choice
  assert.equal(session.awaitingDeferChoice, true);

  session = retryCurrent(session);
  assert.equal(session.awaitingDeferChoice, false);
  assert.deepEqual(session.queue.map((w) => w.id), ['a']);
  assert.equal(session.failCounts.a, 2);

  session = gradeCurrent(session, 'again'); // fail #3 → choice again
  assert.equal(session.awaitingDeferChoice, true);
  assert.equal(session.failCounts.a, 3);

  // Double-submit while choosing is ignored (no extra fail count / no advance).
  const stuck = gradeCurrent(session, 'again');
  assert.equal(stuck.failCounts.a, 3);
  assert.equal(stuck.awaitingDeferChoice, true);
  assert.deepEqual(stuck.queue.map((w) => w.id), ['a']);
});

test('last card 留到下次 goes to summary with deferred=1 and full progress', () => {
  let session = createSession([word('a')]);
  session = gradeCurrent(session, 'again'); // first fail → requeue alone
  assert.deepEqual(session.queue.map((w) => w.id), ['a']);
  session = gradeCurrent(session, 'again'); // second → choice
  assert.equal(session.awaitingDeferChoice, true);

  session = deferCurrent(session);
  assert.ok(isComplete(session));
  assert.deepEqual(session.deferredIds, ['a']);
  assert.equal(session.knownCount, 0);
  assert.equal(handledCount(session), 1);
  assert.equal(session.total, 1);
  assert.deepEqual(session.missedIds, ['a']);
  // Summary: firstTry = total - missed = 0; deferred distinct = 1
  assert.equal(session.total - session.missedIds.length, 0);
  assert.equal(session.deferredIds.length, 1);
});

test('defer choice is a no-op when not awaiting; new round resets fail counts', () => {
  const fresh = createSession(['a', 'b'].map(word));
  assert.equal(fresh.awaitingDeferChoice, false);
  assert.deepEqual(retryCurrent(fresh), fresh);
  assert.deepEqual(deferCurrent(fresh), fresh);

  let session = createSession(['a'].map(word));
  session = gradeCurrent(session, 'again');
  session = gradeCurrent(session, 'again');
  session = deferCurrent(session);
  assert.equal(session.failCounts.a, 2);

  const nextRound = createSession(['a'].map(word));
  assert.deepEqual(nextRound.failCounts, {});
  assert.deepEqual(nextRound.deferredIds, []);
  assert.equal(nextRound.awaitingDeferChoice, false);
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

test('scene refill skips 留到下次 words until due (single-word scene)', () => {
  const scene = [word('hard')];
  // Same schedule as grading 完全不会 then deferring: due in RETRY_DELAY_MS, not yet.
  const deferred = applyGrade(undefined, 'hard', 'again', NOON);
  assert.equal(deferred.nextReviewAt, NOON + RETRY_DELAY_MS);
  assert.ok(!isDue(deferred, NOON));
  const progress = new Map<string, Progress>([['hard', deferred]]);

  // 「再来一组」right away must not resurface the deferred word via early refill.
  assert.deepEqual(pickSessionWords(scene, progress, NOON), []);
  assert.deepEqual(pickReviewWords(scene, progress, NOON), []);

  // Once due, normal scene and 今日复习 both include it.
  const later = deferred.nextReviewAt;
  assert.ok(isDue(deferred, later));
  assert.deepEqual(pickSessionWords(scene, progress, later).map((w) => w.id), ['hard']);
  assert.deepEqual(pickReviewWords(scene, progress, later).map((w) => w.id), ['hard']);
});

test('session never exceeds the round size', () => {
  const words = Array.from({ length: 50 }, (_, i) => word(`w${i}`));
  assert.equal(pickSessionWords(words, new Map(), NOON).length, SESSION_SIZE);
});

test('今日复习 draws only due words, soonest first, max 20', () => {
  const words = Array.from({ length: 30 }, (_, i) => word(`w${i}`));
  const progress = new Map<string, Progress>();
  const learned = (id: string, nextReviewAt: number) =>
    progress.set(id, { ...applyGrade(undefined, id, 'good', NOON), nextReviewAt });

  // 25 due at staggered times, plus fresh and not-yet-due filler.
  for (let i = 0; i < 25; i++) learned(`w${i}`, NOON - (25 - i) * DAY);
  learned('w25', NOON + 5 * DAY); // not due
  // w26–w29 remain fresh

  const ids = pickReviewWords(words, progress, NOON).map((w) => w.id);
  assert.equal(ids.length, SESSION_SIZE);
  assert.deepEqual(
    ids,
    Array.from({ length: 20 }, (_, i) => `w${i}`),
  );
  assert.ok(!ids.includes('w25'));
  assert.ok(!ids.includes('w26'));

  const short = pickReviewWords(words, progress, NOON, 3).map((w) => w.id);
  assert.deepEqual(short, ['w0', 'w1', 'w2']);
  assert.equal(countDue(words, progress, NOON), 25);
});

test('今日复习 stays empty when nothing is due', () => {
  const words = ['a', 'b', 'c'].map(word);
  const progress = new Map<string, Progress>();
  progress.set('a', { ...applyGrade(undefined, 'a', 'good', NOON), nextReviewAt: NOON + DAY });
  assert.deepEqual(pickReviewWords(words, progress, NOON), []);
  assert.equal(countDue(words, progress, NOON), 0);
  assert.equal(pickReviewWords(words, new Map(), NOON).length, 0);
});

test('学新词 draws only unscored words and stays short or empty', () => {
  const words = Array.from({ length: 25 }, (_, i) => word(`w${i}`));
  const progress = new Map<string, Progress>();
  for (let i = 0; i < 22; i++) {
    progress.set(`w${i}`, applyGrade(undefined, `w${i}`, 'good', NOON));
  }
  // 3 fresh remain — do not pad with learned words (unlike pickSessionWords).
  assert.deepEqual(pickFreshWords(words, progress).map((w) => w.id), ['w22', 'w23', 'w24']);
  assert.deepEqual(pickSessionWords(words, progress, NOON).length, SESSION_SIZE);

  for (let i = 22; i < 25; i++) {
    progress.set(`w${i}`, applyGrade(undefined, `w${i}`, 'good', NOON));
  }
  assert.deepEqual(pickFreshWords(words, progress), []);
});

test('grade then immediate loadProgress awaits pending writes (home due path)', async () => {
  let releaseSave!: () => void;
  const saveGate = new Promise<void>((resolve) => {
    releaseSave = resolve;
  });
  const map = new Map<string, Progress>();
  const store: ProgressStore = {
    kind: 'memory',
    async loadAll() {
      return new Map(map);
    },
    async save(p) {
      await saveGate;
      map.set(p.wordId, p);
    },
  };
  __resetProgressStoreForTests(store);

  const duePrev: Progress = {
    ...applyGrade(undefined, 'w', 'good', NOON - 7 * DAY),
    nextReviewAt: NOON - DAY,
  };
  map.set('w', duePrev);
  assert.equal(countDue([word('w')], map, NOON), 1);

  const graded = recordGrade(duePrev, 'w', 'good', NOON);
  assert.ok(graded.nextReviewAt > NOON);
  assert.ok(!isDue(graded, NOON));

  // Home-style read starts while the SQLite write is still queued.
  const pendingLoad = loadProgress();
  assert.equal(map.get('w')?.nextReviewAt, duePrev.nextReviewAt);

  releaseSave();
  const loaded = await pendingLoad;
  assert.equal(loaded.get('w')?.nextReviewAt, graded.nextReviewAt);
  assert.equal(countDue([word('w')], loaded, NOON), 0);

  __resetProgressStoreForTests();
});
