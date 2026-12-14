import { Pressable, StyleSheet, Text, View } from 'react-native';

import { FloatingEmoji } from '@/components/home-motion';
import type { Deck } from '@/lib/decks';
import { colors, fonts, radii, shadow } from '@/theme';

type Props = {
  deck: Deck;
  selected: boolean;
  width: number;
  onPress: () => void;
};

/** Soften a hex accent into a pastel chip border (matches grade-button warmth). */
function softBorder(accent: string): string {
  if (/^#[0-9A-Fa-f]{6}$/.test(accent)) return `${accent}66`;
  return accent;
}

export function DeckTile({ deck, selected, width, onPress }: Props) {
  const count = deck.words.length;
  const empty = count === 0;
  const borderColor = selected ? colors.azulejo : softBorder(deck.accent);

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled: empty }}
      accessibilityLabel={`${deck.zh} ${deck.pt}，${count} 词`}
      disabled={empty}
      onPress={onPress}
      style={({ pressed }) => [
        styles.tile,
        {
          width,
          backgroundColor: deck.tint,
          borderColor,
          borderWidth: selected ? 2 : 1.5,
          shadowOpacity: selected ? 0.12 : 0.07,
          elevation: selected ? 3 : 2,
        },
        empty && styles.empty,
        pressed && !empty && styles.pressed,
      ]}
    >
      <View style={styles.top}>
        <FloatingEmoji active={selected && !empty}>
          <Text style={styles.emoji}>{deck.emoji}</Text>
        </FloatingEmoji>
        {selected ? (
          <View style={styles.check}>
            <Text style={styles.checkMark}>✓</Text>
          </View>
        ) : null}
      </View>
      <Text style={styles.zh} numberOfLines={1}>
        {deck.zh}
      </Text>
      <Text style={styles.pt} numberOfLines={1}>
        {deck.pt}
      </Text>
      <Text style={[styles.count, { color: deck.accent }]}>{empty ? '暂无单词' : `${count} 词`}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    borderRadius: radii.xl,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 2,
    ...shadow,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  pressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.92,
    shadowOpacity: 0.04,
    elevation: 1,
  },
  empty: { opacity: 0.5 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  emoji: { fontSize: 28 },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.azulejoSoft,
    borderWidth: 1.5,
    borderColor: '#B7CBE8',
  },
  checkMark: { color: colors.azulejo, fontSize: 13, fontFamily: fonts.bodyBold },
  zh: { marginTop: 6, fontFamily: fonts.display, fontSize: 17, color: colors.azulejoDeep },
  pt: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.inkSoft, opacity: 0.9 },
  count: { marginTop: 6, fontFamily: fonts.bodyBold, fontSize: 12 },
});
