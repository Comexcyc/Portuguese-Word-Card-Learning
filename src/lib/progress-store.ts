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

export async function loadProgress(): Promise<Map<string, Progress>> {
  return (await getProgressStore()).loadAll();
}

/**
 * Grades one word: computes the next schedule from `prev`, persists it and returns it.
 * Writes are chained so quick consecutive grades are stored in order.
 */
let writeChain: Promise<unknown> = Promise.resolve();

export function recordGrade(prev: Progress | undefined, wordId: string, grade: Grade, now = Date.now()): Progress {
  const next = applyGrade(prev, wordId, grade, now);
  writeChain = writeChain
    .then(() => getProgressStore())
    .then((store) => store.save(next))
    .catch((error) => console.warn('Could not save progress:', error));
  return next;
}
