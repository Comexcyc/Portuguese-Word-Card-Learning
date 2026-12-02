import type { PartOfSpeech, Word } from '@/types/word';

const POS_LABEL: Record<PartOfSpeech, string> = {
  noun: 'n.',
  verb: 'v.',
  adjective: 'adj.',
  adverb: 'adv.',
  other: '',
};

/** Front-of-card text: nouns carry their article, e.g. "a casa". */
export function frontText(word: Word): string {
  return word.article ? `${word.article} ${word.pt}` : word.pt;
}

export function posLabel(word: Word): string {
  return POS_LABEL[word.partOfSpeech];
}
