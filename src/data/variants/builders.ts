import type { VariantForm, VariantGroup, WordVariants } from '@/types/variants';

type PersonTriple = { eu: string; tu: string; ele: string };

function form(label: string, labelZh: string, pt: string, meaningZh?: string, meaningEn?: string): VariantForm {
  return {
    label,
    labelZh,
    pt,
    ...(meaningZh ? { meaningZh } : {}),
    ...(meaningEn ? { meaningEn } : {}),
  };
}

function presentGroup(p: PersonTriple, glossZh: string, glossEn: string): VariantGroup {
  return {
    titleZh: '现在时 · Presente',
    titleEn: 'Present',
    forms: [
      form('eu', '我', p.eu, glossZh, glossEn),
      form('tu', '你', p.tu, glossZh, glossEn),
      form('ele / ela', '他/她', p.ele, glossZh, glossEn),
    ],
  };
}

function perfectGroup(eu: string, ele: string, glossZh: string, glossEn: string): VariantGroup {
  return {
    titleZh: '简单过去 · Pretérito perfeito',
    titleEn: 'Simple past',
    forms: [
      form('eu', '我', eu, glossZh, glossEn),
      form('ele / ela', '他/她', ele, glossZh, glossEn),
    ],
  };
}

function futureGroup(eu: string, ele: string, glossZh: string, glossEn: string): VariantGroup {
  return {
    titleZh: '将来时 · Futuro',
    titleEn: 'Future',
    forms: [
      form('eu', '我', eu, glossZh, glossEn),
      form('ele / ela', '他/她', ele, glossZh, glossEn),
    ],
  };
}

function infinitiveGroup(inf: string, glossZh: string, glossEn: string): VariantGroup {
  return {
    titleZh: '不定式 · Infinitivo',
    titleEn: 'Infinitive',
    forms: [form('infinitivo', '原形', inf, glossZh, glossEn)],
  };
}

/** Hand-built irregular / high-value verb entry. */
export function verbVariants(
  wordId: string,
  infinitive: string,
  glossZh: string,
  glossEn: string,
  present: PersonTriple,
  perfect: { eu: string; ele: string },
  future: { eu: string; ele: string },
  noteZh?: string,
  noteEn?: string,
): WordVariants {
  return {
    wordId,
    kind: 'verb',
    titleZh: `变位 · ${infinitive}`,
    titleEn: `Conjugation · ${infinitive}`,
    ...(noteZh ? { noteZh } : {}),
    ...(noteEn ? { noteEn } : {}),
    groups: [
      infinitiveGroup(infinitive, glossZh, glossEn),
      presentGroup(present, glossZh, glossEn),
      perfectGroup(perfect.eu, perfect.ele, glossZh, glossEn),
      futureGroup(future.eu, future.ele, glossZh, glossEn),
    ],
  };
}

/** Regular -ar verb (pt-PT). Pass `elePresent` when the 3sg needs an accent (e.g. pára). */
export function regularAr(
  wordId: string,
  stem: string,
  glossZh: string,
  glossEn: string,
  elePresent?: string,
): WordVariants {
  const inf = `${stem}ar`;
  return verbVariants(
    wordId,
    inf,
    glossZh,
    glossEn,
    { eu: `${stem}o`, tu: `${stem}as`, ele: elePresent ?? `${stem}a` },
    { eu: `${stem}ei`, ele: `${stem}ou` },
    { eu: `${stem}arei`, ele: `${stem}ará` },
  );
}

export function regularEr(wordId: string, stem: string, glossZh: string, glossEn: string): WordVariants {
  const inf = `${stem}er`;
  return verbVariants(
    wordId,
    inf,
    glossZh,
    glossEn,
    { eu: `${stem}o`, tu: `${stem}es`, ele: `${stem}e` },
    { eu: `${stem}i`, ele: `${stem}eu` },
    { eu: `${stem}erei`, ele: `${stem}erá` },
  );
}

export function regularIr(wordId: string, stem: string, glossZh: string, glossEn: string): WordVariants {
  const inf = `${stem}ir`;
  return verbVariants(
    wordId,
    inf,
    glossZh,
    glossEn,
    { eu: `${stem}o`, tu: `${stem}es`, ele: `${stem}e` },
    { eu: `${stem}i`, ele: `${stem}iu` },
    { eu: `${stem}irei`, ele: `${stem}irá` },
  );
}

/** Noun singular/plural (and optional gendered counterpart). */
export function nounVariants(
  wordId: string,
  singular: string,
  plural: string,
  glossZh: string,
  glossEn: string,
  related?: { label: string; labelZh: string; pt: string; meaningZh: string; meaningEn: string; audioWordId?: string },
): WordVariants {
  const groups: VariantGroup[] = [
    {
      titleZh: '单复数 · Número',
      titleEn: 'Number',
      forms: [
        form('singular', '单数', singular, glossZh, glossEn),
        form('plural', '复数', plural, glossZh, glossEn),
      ],
    },
  ];
  if (related) {
    groups.push({
      titleZh: '相关形式 · Forma relacionada',
      titleEn: 'Related form',
      forms: [
        {
          label: related.label,
          labelZh: related.labelZh,
          pt: related.pt,
          meaningZh: related.meaningZh,
          meaningEn: related.meaningEn,
          ...(related.audioWordId ? { audioWordId: related.audioWordId } : {}),
        },
      ],
    });
  }
  return {
    wordId,
    kind: 'noun',
    titleZh: `词形 · ${singular}`,
    titleEn: `Forms · ${singular}`,
    groups,
  };
}

type AdjQuad = { ms: string; fs: string; mp: string; fp: string };

/** Four-form adjective (or note when plural-only / invariable gender). */
export function adjectiveVariants(
  wordId: string,
  lemma: string,
  glossZh: string,
  glossEn: string,
  forms: AdjQuad | { common: string; plural: string },
): WordVariants {
  if ('common' in forms) {
    return {
      wordId,
      kind: 'adjective',
      titleZh: `词形 · ${lemma}`,
      titleEn: `Forms · ${lemma}`,
      noteZh: '阴阳同形；注意复数变化。',
      noteEn: 'Same form for masculine and feminine; plural changes.',
      groups: [
        {
          titleZh: '单复数 · Número',
          titleEn: 'Number',
          forms: [
            form('singular', '单数', forms.common, glossZh, glossEn),
            form('plural', '复数', forms.plural, glossZh, glossEn),
          ],
        },
      ],
    };
  }
  return {
    wordId,
    kind: 'adjective',
    titleZh: `词形 · ${lemma}`,
    titleEn: `Forms · ${lemma}`,
    groups: [
      {
        titleZh: '性数配合 · Género e número',
        titleEn: 'Gender & number',
        forms: [
          form('m. singular', '阳性单数', forms.ms, glossZh, glossEn),
          form('f. singular', '阴性单数', forms.fs, glossZh, glossEn),
          form('m. plural', '阳性复数', forms.mp, glossZh, glossEn),
          form('f. plural', '阴性复数', forms.fp, glossZh, glossEn),
        ],
      },
    ],
  };
}

/** Regular -o/-a/-os/-as adjective from masculine singular lemma. */
export function regularAdj(wordId: string, ms: string, glossZh: string, glossEn: string): WordVariants {
  const stem = ms.endsWith('o') ? ms.slice(0, -1) : ms;
  return adjectiveVariants(wordId, ms, glossZh, glossEn, {
    ms,
    fs: `${stem}a`,
    mp: `${stem}os`,
    fp: `${stem}as`,
  });
}
