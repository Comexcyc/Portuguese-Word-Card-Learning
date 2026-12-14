import type { WordVariants } from '@/types/variants';

import { adjectiveVariantEntries } from './adjectives';
import { nounVariantEntries } from './nouns';
import { verbVariantEntries } from './verbs';

/** All curated variant packs, keyed by deck word id. */
export const variantEntries: WordVariants[] = [
  ...verbVariantEntries,
  ...nounVariantEntries,
  ...adjectiveVariantEntries,
];

const byId = new Map(variantEntries.map((entry) => [entry.wordId, entry]));

export function getVariants(wordId: string): WordVariants | undefined {
  return byId.get(wordId);
}

export function hasVariants(wordId: string): boolean {
  return byId.has(wordId);
}

export function variantCoverageCount(): number {
  return byId.size;
}
