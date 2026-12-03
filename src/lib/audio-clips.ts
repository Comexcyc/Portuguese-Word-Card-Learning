import { exampleClips, wordClips } from '@/data/audio-clips';

/** Bundled pt-PT recording of the card front (lemma, with article for nouns). */
export function getWordClip(wordId: string): number | undefined {
  return wordClips[wordId];
}

/** Bundled pt-PT recording of the example sentence. */
export function getExampleClip(wordId: string): number | undefined {
  return exampleClips[wordId];
}
