import type { Grade, Progress } from '@/types/word';

import { applyGrade } from './srs';
import { openSqliteStore } from './sqlite-progress-store';

export type ProgressStore = {
  loadAll(): Promise<Map<string, Progress>>;
  save(progress: Progress): Promise<void>;
  /** 'sqlite' persists across restarts; 'memory' is a session-only fallback. */
  readonly kind: 'sqlite' | 'memory';
};

export function createMemoryStore(): ProgressStore {
  const map = new Map<string, Progress>();
  return {
    kind: 'memory',
    async loadAll() {
      return new Map(map);
    },
    async save(p) {
      map.set(p.wordId, p);
    },
  };
}

let storePromise: Promise<ProgressStore> | undefined;

/** Opens the on-device database once; falls back to memory if SQLite is unavailable (e.g. web). */
export function getProgressStore(): Promise<ProgressStore> {
  storePromise ??= (async () => {
    try {
      return await openSqliteStore();
    } catch (error) {
      console.warn('Progress database unavailable, progress will not be saved:', error);
      return createMemoryStore();
    }
  })();
  return storePromise;
}

/**
 * Grades one word: computes the next schedule from `prev`, persists it and returns it.
 * Writes are chained so quick consecutive grades are stored in order.
 */
let writeChain: Promise<unknown> = Promise.resolve();

/** Wait until every queued `recordGrade` save has finished (or failed). */
export async function awaitPendingWrites(): Promise<void> {
  await writeChain;
}

/**
 * Loads progress after draining the write queue so a grade-then-immediate-home path
 * does not still count just-reviewed words as due from a stale DB snapshot.
 */
export async function loadProgress(): Promise<Map<string, Progress>> {
  await awaitPendingWrites();
  return (await getProgressStore()).loadAll();
}

export function recordGrade(prev: Progress | undefined, wordId: string, grade: Grade, now = Date.now()): Progress {
  const next = applyGrade(prev, wordId, grade, now);
  writeChain = writeChain
    .then(() => getProgressStore())
    .then((store) => store.save(next))
    .catch((error) => console.warn('Could not save progress:', error));
  return next;
}

/** Test-only: swap the backing store and clear the write queue. */
export function __resetProgressStoreForTests(store?: ProgressStore): void {
  storePromise = store ? Promise.resolve(store) : undefined;
  writeChain = Promise.resolve();
}
