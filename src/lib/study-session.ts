import type { Grade, Progress, Word } from '../types/word';
import { isDue } from './srs';

export type StudySession = {
  /** Cards still to be completed this round; the head is the current card. */
  queue: Word[];
  total: number;
  /** Increments on every grade so each card appearance gets a fresh key. */
  step: number;
  knownCount: number;
  /** Ids of words graded 完全不会 at least once this round. */
  missedIds: string[];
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
    else early.push({ word, at: p.nextReviewAt });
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
  return { queue: [...words], total: words.length, step: 0, knownCount: 0, missedIds: [] };
}

/** Any passing grade completes the card; 完全不会 sends it to the back of the queue. */
export function gradeCurrent(session: StudySession, grade: Grade): StudySession {
  const [current, ...rest] = session.queue;
  if (!current) return session;

  if (grade !== 'again') {
    return { ...session, queue: rest, step: session.step + 1, knownCount: session.knownCount + 1 };
  }

  return {
    ...session,
    queue: [...rest, current],
    step: session.step + 1,
    missedIds: session.missedIds.includes(current.id)
      ? session.missedIds
      : [...session.missedIds, current.id],
  };
}

export function isComplete(session: StudySession): boolean {
  return session.queue.length === 0;
}
