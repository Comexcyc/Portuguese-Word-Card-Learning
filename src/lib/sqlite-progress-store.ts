import type { Grade, Progress } from '@/types/word';

import type { ProgressStore } from './progress-store';

const DB_NAME = 'progress.db';
const SCHEMA_VERSION = 1;

type Row = {
  word_id: string;
  status: Progress['status'];
  box: number;
  ease_factor: number;
  interval_days: number;
  next_review_at: number;
  last_reviewed_at: number;
  last_grade: Grade | 'known' | 'unknown';
  known_count: number;
  unknown_count: number;
};

/** Rows written before four-level grading stored 'known' / 'unknown'. */
function normalizeGrade(g: Row['last_grade']): Grade {
  if (g === 'known') return 'good';
  if (g === 'unknown') return 'again';
  return g;
}

function fromRow(r: Row): Progress {
  return {
    wordId: r.word_id,
    status: r.status,
    box: r.box,
    easeFactor: r.ease_factor,
    intervalDays: r.interval_days,
    nextReviewAt: r.next_review_at,
    lastReviewedAt: r.last_reviewed_at,
    lastGrade: normalizeGrade(r.last_grade),
    knownCount: r.known_count,
    unknownCount: r.unknown_count,
  };
}

export async function openSqliteStore(): Promise<ProgressStore> {
  const SQLite = await import('expo-sqlite');
  const db = await SQLite.openDatabaseAsync(DB_NAME);
  await db.execAsync('PRAGMA journal_mode = WAL;');

  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  if ((row?.user_version ?? 0) < SCHEMA_VERSION) {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS user_progress (
        word_id TEXT PRIMARY KEY NOT NULL,
        status TEXT NOT NULL,
        box INTEGER NOT NULL,
        ease_factor REAL NOT NULL,
        interval_days INTEGER NOT NULL,
        next_review_at INTEGER NOT NULL,
        last_reviewed_at INTEGER NOT NULL,
        last_grade TEXT NOT NULL,
        known_count INTEGER NOT NULL,
        unknown_count INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_user_progress_next_review ON user_progress (next_review_at);
      PRAGMA user_version = ${SCHEMA_VERSION};
    `);
  }

  return {
    kind: 'sqlite',
    async loadAll() {
      const rows = await db.getAllAsync<Row>('SELECT * FROM user_progress');
      return new Map(rows.map((r) => [r.word_id, fromRow(r)]));
    },
    async save(p) {
      await db.runAsync(
        `INSERT OR REPLACE INTO user_progress
          (word_id, status, box, ease_factor, interval_days, next_review_at,
           last_reviewed_at, last_grade, known_count, unknown_count)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        p.wordId,
        p.status,
        p.box,
        p.easeFactor,
        p.intervalDays,
        p.nextReviewAt,
        p.lastReviewedAt,
        p.lastGrade,
        p.knownCount,
        p.unknownCount,
      );
    },
  };
}
