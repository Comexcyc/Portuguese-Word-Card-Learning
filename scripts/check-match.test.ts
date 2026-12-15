import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  MATCH_BATCH_SIZE,
  advanceBatch,
  createMatchSession,
  firstTryCount,
  gradeFromMistakes,
  isMatchComplete,
  matchedCount,
  missedCount,
  shuffleIds,
  tapMatchTile,
} from '../src/lib/match-session';
import { pickReviewWords } from '../src/lib/study-session';
import { applyGrade, isDue } from '../src/lib/srs';
import type { Progress, Word } from '../src/types/word';

const DAY = 24 * 60 * 60 * 1000;
const NOON = new Date(2026, 5, 10, 12, 0, 0).getTime();

const word = (id: string, zh = id): Word => ({
  id,
  pt: id,
  partOfSpeech: 'noun',
  meaningZh: zh,
  meaningEn: id,
});

/** Deterministic “shuffle”: reverse order. */
const reverseRandom = () => 0.99;

test('gradeFromMistakes maps first-try to good and retries to hard', () => {
  assert.equal(gradeFromMistakes(0), 'good');
  assert.equal(gradeFromMistakes(1), 'hard');
  assert.equal(gradeFromMistakes(3), 'hard');
});

test('match round batches due pool into groups of MATCH_BATCH_SIZE', () => {
  const pool = Array.from({ length: 12 }, (_, i) => word(`w${i}`, `义${i}`));
  let session = createMatchSession(pool, reverseRandom);
  assert.equal(session.batch?.words.length, MATCH_BATCH_SIZE);
  assert.equal(session.cursor, MATCH_BATCH_SIZE);

  // Finish first batch by matching every pair.
  for (const w of [...session.batch!.words]) {
    const a = tapMatchTile(session, 'pt', w.id, reverseRandom);
    assert.equal(a.kind, 'select');
    session = a.session;
    const b = tapMatchTile(session, 'zh', w.id, reverseRandom);
    assert.equal(b.kind, 'correct');
    if (b.kind === 'correct') {
      assert.equal(b.grade, 'good');
      session = b.session;
    }
  }

  assert.equal(matchedCount(session), MATCH_BATCH_SIZE);
  assert.equal(session.batch?.words.length, MATCH_BATCH_SIZE);
  assert.equal(session.cursor, MATCH_BATCH_SIZE * 2);

  // Drain remaining two batches (5 + 2).
  while (!isMatchComplete(session)) {
    const current = session.batch!.words[0]!;
    session = tapMatchTile(session, 'pt', current.id, reverseRandom).session;
    const done = tapMatchTile(session, 'zh', current.id, reverseRandom);
    assert.equal(done.kind, 'correct');
    session = done.session;
  }

  assert.equal(matchedCount(session), 12);
  assert.equal(firstTryCount(session), 12);
  assert.equal(missedCount(session), 0);
  assert.ok(isMatchComplete(session));
});

test('short due list uses a single smaller batch', () => {
  const pool = [word('a', '甲'), word('b', '乙'), word('c', '丙')];
  const session = createMatchSession(pool, reverseRandom);
  assert.equal(session.batch?.words.length, 3);
  assert.equal(session.cursor, 3);
  assert.deepEqual(session.batch?.ptOrder.slice().sort(), ['a', 'b', 'c']);
});

test('wrong pair increments mistakes and correct then grades hard', () => {
  const pool = [word('a', '甲'), word('b', '乙')];
  let session = createMatchSession(pool, reverseRandom);

  session = tapMatchTile(session, 'pt', 'a', reverseRandom).session;
  const miss = tapMatchTile(session, 'zh', 'b', reverseRandom);
  assert.equal(miss.kind, 'wrong');
  session = miss.session;
  assert.equal(session.mistakes.a, 1);
  assert.equal(session.mistakes.b, 1);
  assert.ok(session.wrongFlash);

  session = tapMatchTile(session, 'pt', 'a', reverseRandom).session;
  const hit = tapMatchTile(session, 'zh', 'a', reverseRandom);
  assert.equal(hit.kind, 'correct');
  if (hit.kind === 'correct') {
    assert.equal(hit.grade, 'hard');
    session = hit.session;
  }
  assert.equal(missedCount(session), 1);
  assert.equal(firstTryCount(session), 0);
});

test('same-side retap clears or switches selection', () => {
  const pool = [word('a', '甲'), word('b', '乙')];
  let session = createMatchSession(pool, reverseRandom);
  session = tapMatchTile(session, 'pt', 'a', reverseRandom).session;
  assert.deepEqual(session.selected, { side: 'pt', id: 'a' });

  const cleared = tapMatchTile(session, 'pt', 'a', reverseRandom);
  assert.equal(cleared.kind, 'clear');
  session = cleared.session;
  assert.equal(session.selected, null);

  session = tapMatchTile(session, 'zh', 'b', reverseRandom).session;
  const switched = tapMatchTile(session, 'zh', 'a', reverseRandom);
  assert.equal(switched.kind, 'select');
  assert.deepEqual(switched.session.selected, { side: 'zh', id: 'a' });
});

test('match pool reuses pickReviewWords due-only order', () => {
  const words = Array.from({ length: 8 }, (_, i) => word(`w${i}`, `义${i}`));
  const progress = new Map<string, Progress>();
  for (let i = 0; i < 6; i++) {
    progress.set(`w${i}`, { ...applyGrade(undefined, `w${i}`, 'good', NOON), nextReviewAt: NOON - (6 - i) * DAY });
  }
  progress.set('w6', { ...applyGrade(undefined, 'w6', 'good', NOON), nextReviewAt: NOON + DAY });
  // w7 fresh

  const pool = pickReviewWords(words, progress, NOON);
  assert.deepEqual(
    pool.map((w) => w.id),
    ['w0', 'w1', 'w2', 'w3', 'w4', 'w5'],
  );
  for (const w of pool) assert.ok(isDue(progress.get(w.id), NOON));

  const session = createMatchSession(pool, reverseRandom);
  assert.equal(session.pool.length, 6);
  assert.equal(session.batch?.words.length, MATCH_BATCH_SIZE);
});

test('advanceBatch is a no-op while the current batch still has words', () => {
  const pool = Array.from({ length: 7 }, (_, i) => word(`w${i}`));
  const session = createMatchSession(pool, reverseRandom);
  const again = advanceBatch(session, reverseRandom);
  assert.equal(again.cursor, session.cursor);
  assert.equal(again.batch?.words.length, MATCH_BATCH_SIZE);
});

test('shuffleIds permutes without dropping items', () => {
  const ids = ['a', 'b', 'c', 'd', 'e'];
  const out = shuffleIds(ids, reverseRandom);
  assert.equal(out.length, ids.length);
  assert.deepEqual([...out].sort(), [...ids].sort());
});
