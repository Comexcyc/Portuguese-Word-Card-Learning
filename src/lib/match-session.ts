import type { Grade, Word } from '../types/word';

/** Pairs shown at once on the match board (fewer when the round is short). */
export const MATCH_BATCH_SIZE = 5;

export type MatchSide = 'pt' | 'zh';

export type MatchWordResult = {
  wordId: string;
  /** Wrong pair taps that involved this word before it was matched. */
  mistakes: number;
};

export type MatchSelection = { side: MatchSide; id: string };

export type MatchBatch = {
  /** Still-unmatched words in this batch. */
  words: Word[];
  /** Shuffled word ids for the PT column. */
  ptOrder: string[];
  /** Shuffled word ids for the ZH column (independent of `ptOrder`). */
  zhOrder: string[];
};

export type MatchSession = {
  /** Full review round pool (already due-only, capped). */
  pool: Word[];
  /** Next index into `pool` for the following batch. */
  cursor: number;
  batch: MatchBatch | null;
  results: MatchWordResult[];
  /** Per-word wrong-attempt counts for the active batch (and carried into results). */
  mistakes: Record<string, number>;
  selected: MatchSelection | null;
  /** Brief wrong-pair highlight ids. */
  wrongFlash: { a: string; b: string } | null;
  /** Bumps when a batch starts so the board can remount. */
  step: number;
};

export type MatchAttempt =
  | { kind: 'select'; session: MatchSession }
  | { kind: 'clear'; session: MatchSession }
  | { kind: 'wrong'; session: MatchSession }
  | { kind: 'correct'; session: MatchSession; word: Word; grade: Grade };

/** Fisher–Yates; injectable for tests. */
export function shuffleIds<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    const tmp = out[i]!;
    out[i] = out[j]!;
    out[j] = tmp;
  }
  return out;
}

/** First-try correct → 比较熟; any prior mistake → 有点印象. */
export function gradeFromMistakes(mistakes: number): Grade {
  return mistakes <= 0 ? 'good' : 'hard';
}

export function createMatchSession(pool: Word[], random: () => number = Math.random): MatchSession {
  const base: MatchSession = {
    pool: [...pool],
    cursor: 0,
    batch: null,
    results: [],
    mistakes: {},
    selected: null,
    wrongFlash: null,
    step: 0,
  };
  return advanceBatch(base, random);
}

/** Pull the next batch from the remaining pool; no-op if already complete. */
export function advanceBatch(session: MatchSession, random: () => number = Math.random): MatchSession {
  if (session.batch && session.batch.words.length > 0) return session;
  if (session.cursor >= session.pool.length) {
    return { ...session, batch: null, selected: null, wrongFlash: null };
  }

  const slice = session.pool.slice(session.cursor, session.cursor + MATCH_BATCH_SIZE);
  const ids = slice.map((w) => w.id);
  return {
    ...session,
    cursor: session.cursor + slice.length,
    batch: {
      words: slice,
      ptOrder: shuffleIds(ids, random),
      zhOrder: shuffleIds(ids, random),
    },
    mistakes: {},
    selected: null,
    wrongFlash: null,
    step: session.step + 1,
  };
}

export function matchedCount(session: MatchSession): number {
  return session.results.length;
}

export function isMatchComplete(session: MatchSession): boolean {
  return session.cursor >= session.pool.length && (!session.batch || session.batch.words.length === 0);
}

export function firstTryCount(session: MatchSession): number {
  return session.results.filter((r) => r.mistakes === 0).length;
}

export function missedCount(session: MatchSession): number {
  return session.results.filter((r) => r.mistakes > 0).length;
}

/** Clear a transient wrong-flash without changing board state. */
export function clearWrongFlash(session: MatchSession): MatchSession {
  if (!session.wrongFlash) return session;
  return { ...session, wrongFlash: null };
}

/**
 * Tap a PT or ZH tile. Same-side retap switches (or clears if same id).
 * Crossing sides either matches, misses, or waits for the other side.
 */
export function tapMatchTile(
  session: MatchSession,
  side: MatchSide,
  id: string,
  random: () => number = Math.random,
): MatchAttempt {
  if (!session.batch || session.batch.words.length === 0) {
    return { kind: 'select', session };
  }
  if (!session.batch.words.some((w) => w.id === id)) {
    return { kind: 'select', session };
  }

  const selected = session.selected;
  if (!selected) {
    return { kind: 'select', session: { ...session, selected: { side, id }, wrongFlash: null } };
  }

  if (selected.side === side) {
    if (selected.id === id) {
      return { kind: 'clear', session: { ...session, selected: null, wrongFlash: null } };
    }
    return { kind: 'select', session: { ...session, selected: { side, id }, wrongFlash: null } };
  }

  const ptId = side === 'pt' ? id : selected.id;
  const zhId = side === 'zh' ? id : selected.id;

  if (ptId !== zhId) {
    const mistakes = { ...session.mistakes };
    mistakes[ptId] = (mistakes[ptId] ?? 0) + 1;
    mistakes[zhId] = (mistakes[zhId] ?? 0) + 1;
    return {
      kind: 'wrong',
      session: {
        ...session,
        mistakes,
        selected: null,
        wrongFlash: { a: ptId, b: zhId },
      },
    };
  }

  const word = session.batch.words.find((w) => w.id === ptId);
  if (!word) {
    return { kind: 'clear', session: { ...session, selected: null, wrongFlash: null } };
  }

  const miss = session.mistakes[ptId] ?? 0;
  const grade = gradeFromMistakes(miss);
  const remaining = session.batch.words.filter((w) => w.id !== ptId);
  const without = (order: string[]) => order.filter((x) => x !== ptId);
  let next: MatchSession = {
    ...session,
    batch: {
      words: remaining,
      ptOrder: without(session.batch.ptOrder),
      zhOrder: without(session.batch.zhOrder),
    },
    results: [...session.results, { wordId: ptId, mistakes: miss }],
    selected: null,
    wrongFlash: null,
  };

  if (remaining.length === 0) {
    next = advanceBatch(next, random);
  }

  return { kind: 'correct', session: next, word, grade };
}
