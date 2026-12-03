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
};

/** v1 grading: two buttons (不认识 / 认识). Anki-style grades may be added later. */
export type Grade = 'unknown' | 'known';
