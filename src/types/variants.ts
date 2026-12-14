/** Curated related forms (conjugations, gender/number) shown on an optional variants screen. */

export type VariantPos = 'verb' | 'noun' | 'adjective' | 'other';

export type VariantForm = {
  /** Slot label, e.g. "eu · presente" or "feminino plural". */
  label: string;
  labelZh?: string;
  /** European Portuguese form. */
  pt: string;
  meaningZh?: string;
  meaningEn?: string;
  /**
   * Optional lemma id whose bundled word clip matches this surface form.
   * When omitted, the app may still match by exact lemma text.
   */
  audioWordId?: string;
};

export type VariantGroup = {
  titleZh: string;
  titleEn: string;
  forms: VariantForm[];
};

export type WordVariants = {
  /** Must match an existing word id in the deck. */
  wordId: string;
  kind: VariantPos;
  titleZh: string;
  titleEn: string;
  noteZh?: string;
  noteEn?: string;
  groups: VariantGroup[];
};
