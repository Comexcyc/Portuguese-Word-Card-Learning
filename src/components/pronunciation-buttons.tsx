import { Pressable, StyleSheet, Text, View } from 'react-native';

import { speakPortuguese, type SpeechRate } from '@/lib/speech';
import { colors, fonts, radii } from '@/theme';

const RATES: { rate: SpeechRate; label: string }[] = [
  { rate: 0.9, label: '学习 0.9×' },
  { rate: 0.7, label: '慢速 0.7×' },
  { rate: 1, label: '原速 1×' },
];

/** `clip` is the bundled pt-PT recording; without it the system voice reads `text`. */
export function PronunciationButtons({ text, clip }: { text: string; clip?: number }) {
  return (
    <View style={styles.row}>
      {RATES.map(({ rate, label }) => (
        <Pressable
          key={rate}
          accessibilityRole="button"
          accessibilityLabel={`朗读 ${rate}x`}
          onPress={() => speakPortuguese(text, rate, clip)}
          style={({ pressed }) => [styles.button, rate === 0.9 && styles.primary, pressed && styles.pressed]}
        >
          <Text style={[styles.label, rate === 0.9 && { color: colors.tile }]}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 6, justifyContent: 'center', flexWrap: 'wrap' },
  primary: { backgroundColor: colors.azulejo },
  button: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 9,
    borderRadius: radii.md,
    backgroundColor: colors.azulejoSoft,
  },
  pressed: { opacity: 0.76, transform: [{ scale: 0.97 }] },
  label: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.azulejoDeep },
});
