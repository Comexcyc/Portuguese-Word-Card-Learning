import { Pressable, StyleSheet, Text, View } from 'react-native';

import { speakPortuguese, type SpeechRate } from '@/lib/speech';

const RATES: { rate: SpeechRate; label: string }[] = [
  { rate: 1.0, label: '🔊 1.0x' },
  { rate: 0.75, label: '🐢 0.75x' },
];

export function PronunciationButtons({ text }: { text: string }) {
  return (
    <View style={styles.row}>
      {RATES.map(({ rate, label }) => (
        <Pressable
          key={rate}
          accessibilityRole="button"
          accessibilityLabel={`朗读 ${rate}x`}
          onPress={() => speakPortuguese(text, rate)}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.label}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10 },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#E6F4FE',
  },
  pressed: { opacity: 0.6 },
  label: { fontSize: 15, color: '#0A5CA8', fontWeight: '600' },
});
