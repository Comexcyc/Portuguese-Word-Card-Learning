import { getVariants, hasVariants } from '@/data/variants';
import { getWordClip } from '@/lib/audio-clips';
import { words } from '@/data/words';
import type { VariantForm } from '@/types/variants';

export { getVariants, hasVariants };

/** Lemma text → word id for clip reuse when a variant form matches a deck headword. */
const lemmaToWordId = new Map<string, string>();
for (const word of words) {
  if (!lemmaToWordId.has(word.pt)) lemmaToWordId.set(word.pt, word.id);
  if (word.article) {
    const withArticle = `${word.article} ${word.pt}`;
    if (!lemmaToWordId.has(withArticle)) lemmaToWordId.set(withArticle, word.id);
  }
}

/** Bundled clip asset for a variant form when it matches an existing lemma; otherwise undefined. */
export function resolveFormClip(form: VariantForm): number | undefined {
  if (form.audioWordId) return getWordClip(form.audioWordId);
  const byText = lemmaToWordId.get(form.pt);
  if (byText) return getWordClip(byText);
  // Also try stripping a leading article for noun forms like "o irmão".
  const stripped = form.pt.replace(/^(o|a|os|as)\s+/i, '');
  if (stripped !== form.pt) {
    const id = lemmaToWordId.get(stripped);
    if (id) return getWordClip(id);
  }
  return undefined;
}
