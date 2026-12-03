export type PartOfSpeech = 'noun' | 'verb' | 'adjective' | 'adverb' | 'other';

/** CEFR level the word is typically taught at (approximate, for deck grouping). */
export type Cefr = 'A1' | 'A2' | 'B1';

/** Everyday scene a word is primarily studied in; words without one belong to the general pool. */
export type SceneId =
  | 'greetings'
  | 'family'
  | 'home'
  | 'supermarket'
  | 'restaurant'
  | 'shopping'
  | 'city'
  | 'travel'
  | 'work'
  | 'school'
  | 'health'
  | 'nature'
  | 'time'
  | 'numbers'
  | 'leisure'
  | 'tech'
  | 'feelings';

export type Article = 'o' | 'a' | 'os' | 'as';

export type Word = {
  id: string;
  /** European Portuguese (pt-PT) headword. */
  pt: string;
  /** Definite article, set for nouns so the gender is learned with the word. */
  article?: Article;
  partOfSpeech: PartOfSpeech;
  cefr?: Cefr;
  /** Primary scene; absent means the word sits in the general pool. */
  scene?: SceneId;
  /** Simplified Chinese meaning. */
  meaningZh: string;
  /** English meaning. */
  meaningEn: string;
  /** Example sentence in pt-PT. */
  example?: string;
  /** Simplified Chinese translation of `example`. */
  exampleZh?: string;
  /** English translation of `example`. */
  exampleEn?: string;
};

/** v1 grading: two buttons (不认识 / 认识). Anki-style grades may be added later. */
export type Grade = 'unknown' | 'known';

export type ProgressStatus = 'new' | 'learning' | 'review' | 'mastered';

/** Per-word learning state stored locally on the device (never shipped with the word list). */
export type Progress = {
  wordId: string;
  status: ProgressStatus;
  /** Leitner box, 0 (just missed) to 5 (longest interval). */
  box: number;
  /** Simplified SM-2 ease factor; scales the Leitner interval. */
  easeFactor: number;
  intervalDays: number;
  /** Unix ms; the word is due once `Date.now() >= nextReviewAt`. */
  nextReviewAt: number;
  lastReviewedAt: number;
  lastGrade: Grade;
  knownCount: number;
  unknownCount: number;
};
