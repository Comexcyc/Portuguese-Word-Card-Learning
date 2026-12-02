import type { Grade, Word } from '@/types/word';

export type StudySession = {
  /** Cards still to be completed this round; the head is the current card. */
  queue: Word[];
  total: number;
  /** Increments on every grade so each card appearance gets a fresh key. */
  step: number;
  knownCount: number;
  /** Ids of words graded 不认识 at least once this round. */
  missedIds: string[];
};

export function createSession(words: Word[]): StudySession {
  return { queue: [...words], total: words.length, step: 0, knownCount: 0, missedIds: [] };
}

/** 认识 completes the card; 不认识 sends it to the back of the queue. */
export function gradeCurrent(session: StudySession, grade: Grade): StudySession {
  const [current, ...rest] = session.queue;
  if (!current) return session;

  if (grade === 'known') {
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
