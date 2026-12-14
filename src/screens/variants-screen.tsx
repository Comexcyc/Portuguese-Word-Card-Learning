import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ScreenContainer } from '@/components/screen-container';
import { useSpeechRate } from '@/components/speech-rate';
import { words } from '@/data/words';
import { speakPortuguese } from '@/lib/speech';
import { frontText } from '@/lib/word-display';
import { getVariants, resolveFormClip } from '@/lib/variants';
import { colors, fonts, radii } from '@/theme';
import type { VariantForm, VariantGroup } from '@/types/variants';

export function VariantsScreen() {
  const router = useRouter();
  const { wordId } = useLocalSearchParams<{ wordId?: string }>();
  const word = words.find((w) => w.id === wordId);
  const pack = wordId ? getVariants(wordId) : undefined;

  if (!word || !pack) {
    return (
      <ScreenContainer edges={['bottom', 'left', 'right']}>
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>没有可查看的变体</Text>
          <Text style={styles.emptySub}>Sem formas · 返回卡片继续学习</Text>
          <Pressable accessibilityRole="button" style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backBtnLabel}>返回 · Voltar</Text>
          </Pressable>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.lemma}>{frontText(word)}</Text>
        <Text style={styles.titleZh}>{pack.titleZh}</Text>
        <Text style={styles.titleEn}>{pack.titleEn}</Text>
        {pack.noteZh ? <Text style={styles.note}>{pack.noteZh}</Text> : null}
        {pack.noteEn ? <Text style={styles.noteEn}>{pack.noteEn}</Text> : null}

        {pack.groups.map((group) => (
          <GroupBlock key={`${group.titleEn}-${group.titleZh}`} group={group} />
        ))}

        <Text style={styles.footer}>返回后可继续评分 · A classificação fica no ecrã de estudo</Text>
      </ScrollView>
    </ScreenContainer>
  );
}

function GroupBlock({ group }: { group: VariantGroup }) {
  return (
    <View style={styles.group}>
      <Text style={styles.groupTitle}>{group.titleZh}</Text>
      <Text style={styles.groupTitleEn}>{group.titleEn}</Text>
      {group.forms.map((form) => (
        <FormRow key={`${form.label}-${form.pt}`} form={form} />
      ))}
    </View>
  );
}

function FormRow({ form }: { form: VariantForm }) {
  const { rate } = useSpeechRate();
  const clip = resolveFormClip(form);
  return (
    <View style={styles.formRow}>
      <View style={styles.formText}>
        <Text style={styles.formLabel}>
          {form.labelZh ? `${form.labelZh} · ${form.label}` : form.label}
        </Text>
        <View style={styles.ptRow}>
          <Text style={styles.formPt}>{form.pt}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`朗读 ${form.pt}`}
            onPress={() => speakPortuguese(form.pt, rate, clip)}
            style={({ pressed }) => [styles.play, pressed && styles.playPressed]}
          >
            <Text style={styles.playLabel}>{clip != null ? '🔊' : '🔈'}</Text>
          </Pressable>
        </View>
        {form.meaningZh ? <Text style={styles.formZh}>{form.meaningZh}</Text> : null}
        {form.meaningEn ? <Text style={styles.formEn}>{form.meaningEn}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 20, gap: 14, paddingBottom: 40 },
  lemma: {
    fontFamily: fonts.displayBold,
    fontSize: 36,
    color: colors.azulejoDeep,
    textAlign: 'center',
  },
  titleZh: {
    fontFamily: fonts.bodyBold,
    fontSize: 18,
    color: colors.caramel,
    textAlign: 'center',
  },
  titleEn: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: colors.inkSoft,
    textAlign: 'center',
    marginTop: -6,
  },
  note: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.azulejo,
    textAlign: 'center',
    backgroundColor: colors.azulejoSoft,
    padding: 12,
    borderRadius: radii.md,
  },
  noteEn: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.inkSoft,
    textAlign: 'center',
    marginTop: -6,
  },
  group: {
    gap: 10,
    padding: 14,
    borderRadius: radii.lg,
    backgroundColor: colors.tile,
    borderWidth: 1.5,
    borderColor: colors.line,
  },
  groupTitle: { fontFamily: fonts.displayMedium, fontSize: 18, color: colors.azulejoDeep },
  groupTitleEn: { fontFamily: fonts.body, fontSize: 13, color: colors.inkFaint, marginTop: -6 },
  formRow: {
    gap: 8,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: colors.azulejoMist,
  },
  formText: { gap: 2 },
  formLabel: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.caramel },
  ptRow: { flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  formPt: { fontFamily: fonts.displayBold, fontSize: 24, color: colors.azulejoDeep, flexShrink: 1 },
  play: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: radii.sm,
    backgroundColor: colors.azulejoSoft,
    borderWidth: 1.5,
    borderColor: colors.line,
  },
  playPressed: { backgroundColor: colors.line, transform: [{ scale: 0.97 }] },
  playLabel: { fontSize: 16 },
  formZh: { fontFamily: fonts.bodyMedium, fontSize: 15, color: colors.ink },
  formEn: { fontFamily: fonts.body, fontSize: 13, color: colors.inkSoft },
  footer: {
    marginTop: 8,
    textAlign: 'center',
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.inkFaint,
  },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 8 },
  emptyTitle: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.azulejoDeep },
  emptySub: { fontFamily: fonts.bodyMedium, fontSize: 15, color: colors.inkSoft, textAlign: 'center' },
  backBtn: {
    marginTop: 16,
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: radii.lg,
    backgroundColor: colors.azulejo,
    borderBottomWidth: 5,
    borderBottomColor: colors.azulejoDeep,
  },
  backBtnLabel: { fontFamily: fonts.displayBold, fontSize: 18, color: '#fff' },
});
