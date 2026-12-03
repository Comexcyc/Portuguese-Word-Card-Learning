import type { ProgressStore } from './progress-store';

/** expo-sqlite's web build needs wasm bundling; web uses the in-memory store instead. */
export async function openSqliteStore(): Promise<ProgressStore> {
  throw new Error('SQLite progress storage is not available on web');
}
