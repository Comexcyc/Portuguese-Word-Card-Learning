import type { Grade, Progress, ProgressStatus } from '../types/word';

/** Days until the next review for each Leitner box. Box 0 is a short retry, not a day count. */
export const BOX_INTERVAL_DAYS = [0, 1, 3, 7, 14, 30] as const;
export const MAX_BOX = BOX_INTERVAL_DAYS.length - 1;

/** A missed word comes back after this long, so it is due again in the next session. */
export const RETRY_DELAY_MS = 10 * 60 * 1000;

export const DEFAULT_EASE = 2.5;
export const MIN_EASE = 1.3;
const EASE_GAIN_KNOWN = 0.05;
const EASE_LOSS_UNKNOWN = 0.15;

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
 * Two-button Leitner schedule with a light SM-2 ease factor.
 * 不认识 drops to box 0 and returns in 10 minutes; 认识 moves up one box and the interval is
 * the box's base days scaled by ease / 2.5 (struggling words come back a little sooner).
 * Day-based reviews are due from local midnight of the due date, so "today's reviews" is stable.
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

  if (grade === 'unknown') {
    return {
      ...base,
      status: 'learning',
      box: 0,
      easeFactor: Math.max(MIN_EASE, base.easeFactor - EASE_LOSS_UNKNOWN),
      intervalDays: 0,
      nextReviewAt: now + RETRY_DELAY_MS,
      lastReviewedAt: now,
      lastGrade: 'unknown',
      unknownCount: base.unknownCount + 1,
    };
  }

  const box = Math.min(MAX_BOX, base.box + 1);
  const easeFactor = Math.min(DEFAULT_EASE, base.easeFactor + EASE_GAIN_KNOWN);
  const intervalDays = Math.max(1, Math.round((BOX_INTERVAL_DAYS[box] * easeFactor) / DEFAULT_EASE));
  return {
    ...base,
    status: statusForBox(box),
    box,
    easeFactor,
    intervalDays,
    nextReviewAt: startOfLocalDay(now, intervalDays),
    lastReviewedAt: now,
    lastGrade: 'known',
    knownCount: base.knownCount + 1,
  };
}

export function isDue(progress: Progress | undefined, now: number): boolean {
  return progress !== undefined && progress.nextReviewAt <= now;
}
