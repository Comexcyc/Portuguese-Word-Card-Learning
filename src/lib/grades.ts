import type { Grade } from '../types/word';

export type GradeMeta = {
  grade: Grade;
  zh: string;
  /** Short pt-PT hint shown under the Chinese label. */
  sub: string;
};

/** Button order, hardest to easiest. */
export const GRADES: readonly GradeMeta[] = [
  { grade: 'again', zh: '完全不会', sub: 'Ainda não' },
  { grade: 'hard', zh: '有点印象', sub: 'Vagamente' },
  { grade: 'good', zh: '比较熟', sub: 'Já sei' },
  { grade: 'easy', zh: '很熟', sub: 'Fácil' },
];
