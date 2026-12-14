import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ScreenContainer } from '@/components/screen-container';
import { useSpeechRate } from '@/components/speech-rate';
import { words } from '@/data/words';
import { speakPortuguese } from '@/lib/speech';
import { frontText } from '@/lib/word-display';
import { getVariants, resolveFormClip } from '@/lib/variants';
import { fonts, radii } from '@/theme';
import { useTheme } from '@/theme-context';
import type { VariantForm, VariantGroup } from '@/types/variants';

export function VariantsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { wordId } = useLocalSearchParams<{ wordId?: string }>();
  const word = words.find((w) => w.id === wordId);
  const pack = wordId ? getVariants(wordId) : undefined;

  if (!word || !pack) {
    return (
      <ScreenContainer edges={['bottom', 'left', 'right']}>
        <View style={styles.empty}>
          <Text style={[styles.emptyTitle, { color: colors.azulejoDeep }]}>没有可查看的变体</Text>
          <Text style={[styles.emptySub, { color: colors.inkSoft }]}>Sem formas · 返回卡片继续学习</Text>
          <Pressable
            accessibilityRole="button"
            style={[styles.backBtn, { backgroundColor: colors.azulejo, borderBottomColor: colors.azulejoDeep }]}
            onPress={() => router.back()}
          >
            <Text style={[styles.backBtnLabel, { color: colors.onAzulejo }]}>返回 · Voltar</Text>
          </Pressable>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[styles.lemma, { color: colors.azulejoDeep }]}>{frontText(word)}</Text>
        <Text style={[styles.titleZh, { color: colors.caramel }]}>{pack.titleZh}</Text>
        <Text style={[styles.titleEn, { color: colors.inkSoft }]}>{pack.titleEn}</Text>
        {pack.noteZh ? (
          <Text style={[styles.note, { color: colors.azulejo, backgroundColor: colors.azulejoSoft }]}>
            {pack.noteZh}
          </Text>
        ) : null}
        {pack.noteEn ? <Text style={[styles.noteEn, { color: colors.inkSoft }]}>{pack.noteEn}</Text> : null}

        {pack.groups.map((group) => (
          <GroupBlock key={`${group.titleEn}-${group.titleZh}`} group={group} />
        ))}

        <Text style={[styles.footer, { color: colors.inkFaint }]}>
          返回后可继续评分 · A classificação fica no ecrã de estudo
        </Text>
      </ScrollView>
    </ScreenContainer>
  );
}

function GroupBlock({ group }: { group: VariantGroup }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.group, { backgroundColor: colors.tile, borderColor: colors.line }]}>
      <Text style={[styles.groupTitle, { color: colors.azulejoDeep }]}>{group.titleZh}</Text>
      <Text style={[styles.groupTitleEn, { color: colors.inkFaint }]}>{group.titleEn}</Text>
      {group.forms.map((form) => (
        <FormRow key={`${form.label}-${form.pt}`} form={form} />
      ))}
    </View>
  );
}

function FormRow({ form }: { form: VariantForm }) {
  const { rate } = useSpeechRate();
  const { colors } = useTheme();
  const clip = resolveFormClip(form);
  return (
    <View style={[styles.formRow, { borderTopColor: colors.azulejoMist }]}>
      <View style={styles.formText}>
        <Text style={[styles.formLabel, { color: colors.caramel }]}>
          {form.labelZh ? `${form.labelZh} · ${form.label}` : form.label}
        </Text>
        <View style={styles.ptRow}>
          <Text style={[styles.formPt, { color: colors.azulejoDeep }]}>{form.pt}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`朗读 ${form.pt}`}
            onPress={() => speakPortuguese(form.pt, rate, clip)}
            style={({ pressed }) => [
              styles.play,
              { backgroundColor: colors.azulejoSoft, borderColor: colors.line },
              pressed && { backgroundColor: colors.line, transform: [{ scale: 0.97 }] },
            ]}
          >
            <Text style={styles.playLabel}>{clip != null ? '🔊' : '🔈'}</Text>
          </Pressable>
        </View>
        {form.meaningZh ? <Text style={[styles.formZh, { color: colors.ink }]}>{form.meaningZh}</Text> : null}
        {form.meaningEn ? <Text style={[styles.formEn, { color: colors.inkSoft }]}>{form.meaningEn}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 20, gap: 14, paddingBottom: 40 },
  lemma: {
    fontFamily: fonts.displayBold,
    fontSize: 36,
    textAlign: 'center',
  },
  titleZh: {
    fontFamily: fonts.bodyBold,
    fontSize: 18,
    textAlign: 'center',
  },
  titleEn: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    textAlign: 'center',
    marginTop: -6,
  },
  note: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    textAlign: 'center',
    padding: 12,
    borderRadius: radii.md,
  },
  noteEn: {
    fontFamily: fonts.body,
    fontSize: 13,
    textAlign: 'center',
    marginTop: -6,
  },
  group: {
    gap: 10,
    padding: 14,
    borderRadius: radii.lg,
    borderWidth: 1.5,
  },
  groupTitle: { fontFamily: fonts.displayMedium, fontSize: 18 },
  groupTitleEn: { fontFamily: fonts.body, fontSize: 13, marginTop: -6 },
  formRow: {
    gap: 8,
    paddingVertical: 10,
    borderTopWidth: 1,
  },
  formText: { gap: 2 },
  formLabel: { fontFamily: fonts.bodyMedium, fontSize: 13 },
  ptRow: { flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  formPt: { fontFamily: fonts.displayBold, fontSize: 24, flexShrink: 1 },
  play: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: radii.sm,
    borderWidth: 1.5,
  },
  playLabel: { fontSize: 16 },
  formZh: { fontFamily: fonts.bodyMedium, fontSize: 15 },
  formEn: { fontFamily: fonts.body, fontSize: 13 },
  footer: {
    marginTop: 8,
    textAlign: 'center',
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
  },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 8 },
  emptyTitle: { fontFamily: fonts.displayBold, fontSize: 22 },
  emptySub: { fontFamily: fonts.bodyMedium, fontSize: 15, textAlign: 'center' },
  backBtn: {
    marginTop: 16,
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: radii.lg,
    borderBottomWidth: 5,
  },
  backBtnLabel: { fontFamily: fonts.displayBold, fontSize: 18 },
});
