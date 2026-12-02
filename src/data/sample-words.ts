import type { Word } from '@/types/word';

// Tiny placeholder set to exercise the data shape; the full corpus comes later.
export const sampleWords: Word[] = [
  {
    id: 'obrigado',
    pt: 'obrigado',
    partOfSpeech: 'other',
    meaningZh: '谢谢',
    meaningEn: 'thank you',
    example: 'Muito obrigado pela ajuda.',
  },
  {
    id: 'casa',
    pt: 'casa',
    article: 'a',
    partOfSpeech: 'noun',
    meaningZh: '房子；家',
    meaningEn: 'house; home',
    example: 'A minha casa fica em Lisboa.',
  },
  {
    id: 'comer',
    pt: 'comer',
    partOfSpeech: 'verb',
    meaningZh: '吃',
    meaningEn: 'to eat',
    example: 'Vamos comer pastéis de nata.',
  },
  {
    id: 'bonito',
    pt: 'bonito',
    partOfSpeech: 'adjective',
    meaningZh: '漂亮的',
    meaningEn: 'beautiful; nice',
    example: 'Que dia bonito!',
  },
];
