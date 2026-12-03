import type { Article, Cefr, PartOfSpeech, Word } from '../../types/word';

/** [pt, 中文, English, example?, 例句中文?, example English?] */
export type Entry = [
  pt: string,
  zh: string,
  en: string,
  example?: string,
  exampleZh?: string,
  exampleEn?: string,
];
/** [article, pt, 中文, English, example?] */
export type NounEntry = [article: Article, ...Entry];

function slug(pt: string): string {
  return pt
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const ID_OVERRIDES: Record<string, string> = {
  'porquê': 'porque-why',
  'avô': 'avo-grandfather',
  'avó': 'avo-grandmother',
  pais: 'pais-parents',
};

function make(
  cefr: Cefr,
  partOfSpeech: PartOfSpeech,
  [pt, meaningZh, meaningEn, example, exampleZh, exampleEn]: Entry,
  article?: Article,
): Word {
  return {
    id: ID_OVERRIDES[pt] ?? slug(pt) + (partOfSpeech === 'noun' ? '' : `-${partOfSpeech}`),
    pt,
    ...(article ? { article } : {}),
    partOfSpeech,
    cefr,
    meaningZh,
    meaningEn,
    ...(example ? { example } : {}),
    ...(exampleZh ? { exampleZh } : {}),
    ...(exampleEn ? { exampleEn } : {}),
  };
}

export const nouns = (cefr: Cefr, entries: NounEntry[]): Word[] =>
  entries.map(([article, ...rest]) => make(cefr, 'noun', rest, article));

export const verbs = (cefr: Cefr, entries: Entry[]): Word[] =>
  entries.map((e) => make(cefr, 'verb', e));

export const adjectives = (cefr: Cefr, entries: Entry[]): Word[] =>
  entries.map((e) => make(cefr, 'adjective', e));

export const adverbs = (cefr: Cefr, entries: Entry[]): Word[] =>
  entries.map((e) => make(cefr, 'adverb', e));

/** Pronouns, prepositions, conjunctions, numbers, greetings and set phrases. */
export const others = (cefr: Cefr, entries: Entry[]): Word[] =>
  entries.map((e) => make(cefr, 'other', e));
