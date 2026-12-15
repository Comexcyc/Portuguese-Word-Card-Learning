import type { Grade, Progress, Word } from '../types/word';
import { isDue } from './srs';

export type StudySession = {
  /** Cards still to be completed this round; the head is the current card. */
  queue: Word[];
  total: number;
  /** Increments on every grade so each card appearance gets a fresh key. */
  step: number;
  /** Words that passed (not deferred) this round. */
  knownCount: number;
  /** Ids of words graded 完全不会 at least once this round. */
  missedIds: string[];
  /** Per-word 「完全不会」 taps within this round only. */
  failCounts: Record<string, number>;
  /** Ids removed via 「留到下次」 this round (distinct). */
  deferredIds: string[];
  /**
   * After a second+ 「完全不会」 on the head card, the UI shows defer/retry
   * instead of requeuing immediately. Grade was already saved.
   */
  awaitingDeferChoice: boolean;
};

/** Cards per round (product design: 15-20). */
export const SESSION_SIZE = 20;

export type ProgressMap = ReadonlyMap<string, Progress>;

export type DeckCounts = {
  /** Learned words whose review time has come. */
  due: number;
  /** Words never graded yet. */
  fresh: number;
  /** Words graded at least once (due or not). */
  learned: number;
};

export function countDeck(words: Word[], progress: ProgressMap, now: number): DeckCounts {
  let due = 0;
  let fresh = 0;
  for (const w of words) {
    const p = progress.get(w.id);
    if (!p) fresh++;
    else if (isDue(p, now)) due++;
  }
  return { due, fresh, learned: words.length - fresh };
}

/**
 * Words for one round: due reviews first (most overdue first), then unseen words in deck order,
 * then, only if the deck has nothing else left, words not due yet (soonest first) so a round is
 * never empty while the deck has words.
 *
 * Not-yet-due words last graded 「完全不会」(including「留到下次」) are skipped from that early
 * refill — they only return when due (今日复习 / due bucket), so「再来一组」cannot resurface them.
 */
export function pickSessionWords(
  words: Word[],
  progress: ProgressMap,
  now: number = Date.now(),
  size: number = SESSION_SIZE,
): Word[] {
  const due: { word: Word; at: number }[] = [];
  const fresh: Word[] = [];
  const early: { word: Word; at: number }[] = [];
  for (const word of words) {
    const p = progress.get(word.id);
    if (!p) fresh.push(word);
    else if (isDue(p, now)) due.push({ word, at: p.nextReviewAt });
    else if (p.lastGrade !== 'again') early.push({ word, at: p.nextReviewAt });
  }
  const byTime = (a: { at: number }, b: { at: number }) => a.at - b.at;
  due.sort(byTime);
  early.sort(byTime);

  return [...due.map((d) => d.word), ...fresh, ...early.map((d) => d.word)].slice(0, size);
}

/**
 * Today's review round: only currently due words, soonest-due first, capped at `size`.
 * Does not pad with fresh or not-yet-due words — a short due list means a short round.
 */
export function pickReviewWords(
  words: Word[],
  progress: ProgressMap,
  now: number = Date.now(),
  size: number = SESSION_SIZE,
): Word[] {
  const due: { word: Word; at: number }[] = [];
  for (const word of words) {
    const p = progress.get(word.id);
    if (p && isDue(p, now)) due.push({ word, at: p.nextReviewAt });
  }
  due.sort((a, b) => a.at - b.at);
  return due.map((d) => d.word).slice(0, size);
}

/** Distinct due count across `words` (caller passes the full lexicon for home). */
export function countDue(words: Word[], progress: ProgressMap, now: number): number {
  let due = 0;
  for (const w of words) {
    if (isDue(progress.get(w.id), now)) due++;
  }
  return due;
}

/**
 * 「学新词」round: only unscored words, deck order, capped at `size`.
 * Short when fewer than a full batch remain; empty when everything has been graded.
 */
export function pickFreshWords(
  words: Word[],
  progress: ProgressMap,
  size: number = SESSION_SIZE,
): Word[] {
  const fresh: Word[] = [];
  for (const word of words) {
    if (!progress.get(word.id)) fresh.push(word);
  }
  return fresh.slice(0, size);
}

export function createSession(words: Word[]): StudySession {
  return {
    queue: [...words],
    total: words.length,
    step: 0,
    knownCount: 0,
    missedIds: [],
    failCounts: {},
    deferredIds: [],
    awaitingDeferChoice: false,
  };
}

/** Distinct words finished this round (passed or deferred) — drives the progress bar. */
export function handledCount(session: StudySession): number {
  return session.knownCount + session.deferredIds.length;
}

/**
 * Any passing grade completes the card.
 * First 「完全不会」 requeues to the end; a second+ leaves the card at the head
 * and sets `awaitingDeferChoice` so the UI can offer 「留到下次」 / 「本轮再试一次」.
 * Ignores further grades while a defer choice is pending (avoids double-submit).
 */
export function gradeCurrent(session: StudySession, grade: Grade): StudySession {
  if (session.awaitingDeferChoice) return session;

  const [current, ...rest] = session.queue;
  if (!current) return session;

  if (grade !== 'again') {
    return {
      ...session,
      queue: rest,
      step: session.step + 1,
      knownCount: session.knownCount + 1,
      awaitingDeferChoice: false,
    };
  }

  const fails = (session.failCounts[current.id] ?? 0) + 1;
  const failCounts = { ...session.failCounts, [current.id]: fails };
  const missedIds = session.missedIds.includes(current.id)
    ? session.missedIds
    : [...session.missedIds, current.id];

  if (fails === 1) {
    return {
      ...session,
      queue: [...rest, current],
      step: session.step + 1,
      missedIds,
      failCounts,
      awaitingDeferChoice: false,
    };
  }

  // Second+ fail: keep card current (no step bump → FlashCard stays face-up).
  return {
    ...session,
    queue: [current, ...rest],
    missedIds,
    failCounts,
    awaitingDeferChoice: true,
  };
}

/** 「本轮再试一次」: requeue the head card; next 「完全不会」 shows the choice again. */
export function retryCurrent(session: StudySession): StudySession {
  if (!session.awaitingDeferChoice) return session;
  const [current, ...rest] = session.queue;
  if (!current) return { ...session, awaitingDeferChoice: false };

  return {
    ...session,
    queue: [...rest, current],
    step: session.step + 1,
    awaitingDeferChoice: false,
  };
}

/**
 * 「留到下次」: drop the head card from this round only (no extra grade).
 * Counts toward progress; appears again in 今日复习 when due.
 */
export function deferCurrent(session: StudySession): StudySession {
  if (!session.awaitingDeferChoice) return session;
  const [current, ...rest] = session.queue;
  if (!current) return { ...session, awaitingDeferChoice: false };

  return {
    ...session,
    queue: rest,
    step: session.step + 1,
    deferredIds: session.deferredIds.includes(current.id)
      ? session.deferredIds
      : [...session.deferredIds, current.id],
    awaitingDeferChoice: false,
  };
}

export function isComplete(session: StudySession): boolean {
  return session.queue.length === 0;
}
