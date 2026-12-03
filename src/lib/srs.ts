import type { Grade, Progress, ProgressStatus } from '../types/word';

/** Days until the next review for each Leitner box. Box 0 is a short retry, not a day count. */
export const BOX_INTERVAL_DAYS = [0, 1, 3, 7, 14, 30] as const;
export const MAX_BOX = BOX_INTERVAL_DAYS.length - 1;

/** A 完全不会 word comes back after this long, so it is due again in the next session. */
export const RETRY_DELAY_MS = 10 * 60 * 1000;

/** First box reached from box 0 (new or just missed) for each passing grade. */
const BOX_FROM_ZERO = { hard: 1, good: 2, easy: 3 } as const;
/** Boxes gained from box 1+ (hard stays put). */
const BOX_GAIN = { hard: 0, good: 1, easy: 2 } as const;
/** 有点印象 reviews again after half the box interval. */
const HARD_INTERVAL_FACTOR = 0.5;

export const DEFAULT_EASE = 2.5;
export const MIN_EASE = 1.3;
export const MAX_EASE = 3;
const EASE_DELTA: Record<Grade, number> = { again: -0.2, hard: -0.15, good: 0, easy: 0.1 };

function startOfLocalDay(ms: number, addDays: number): number {
  const d = new Date(ms);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + addDays);
  return d.getTime();
}

function statusForBox(box: number): ProgressStatus {
  if (box >= MAX_BOX) return 'mastered';
  if (box >= 2) return 'review';
  return 'learning';
}

/**
 * Four-grade Leitner schedule with a light SM-2 ease factor.
 * - 完全不会 (again): box 0, due in 10 minutes, ease -0.2.
 * - 有点印象 (hard): box stays (at least 1), next review after half the box interval, ease -0.15.
 * - 比较熟 (good): box +1.
 * - 很熟 (easy): box +2, ease +0.1.
 * From box 0 (new or just missed) 有点印象 / 比较熟 / 很熟 go to 1 / 3 / 7 days.
 * Day intervals are the box's base days scaled by ease / 2.5 (min 1 day) and are due from
 * local midnight of the due date, so "today's reviews" is stable.
 */
export function applyGrade(prev: Progress | undefined, wordId: string, grade: Grade, now: number): Progress {
  const base: Progress = prev ?? {
    wordId,
    status: 'new',
    box: 0,
    easeFactor: DEFAULT_EASE,
    intervalDays: 0,
    nextReviewAt: now,
    lastReviewedAt: now,
    lastGrade: grade,
    knownCount: 0,
    unknownCount: 0,
  };
  const easeFactor = Math.min(MAX_EASE, Math.max(MIN_EASE, base.easeFactor + EASE_DELTA[grade]));

  if (grade === 'again') {
    return {
      ...base,
      status: 'learning',
      box: 0,
      easeFactor,
      intervalDays: 0,
      nextReviewAt: now + RETRY_DELAY_MS,
      lastReviewedAt: now,
      lastGrade: grade,
      unknownCount: base.unknownCount + 1,
    };
  }

  const box =
    base.box === 0
      ? BOX_FROM_ZERO[grade]
      : Math.min(MAX_BOX, Math.max(1, base.box + BOX_GAIN[grade]));
  const factor = grade === 'hard' ? HARD_INTERVAL_FACTOR : 1;
  const intervalDays = Math.max(1, Math.round((BOX_INTERVAL_DAYS[box] * factor * easeFactor) / DEFAULT_EASE));
  return {
    ...base,
    status: statusForBox(box),
    box,
    easeFactor,
    intervalDays,
    nextReviewAt: startOfLocalDay(now, intervalDays),
    lastReviewedAt: now,
    lastGrade: grade,
    knownCount: base.knownCount + 1,
  };
}

export function isDue(progress: Progress | undefined, now: number): boolean {
  return progress !== undefined && progress.nextReviewAt <= now;
}
