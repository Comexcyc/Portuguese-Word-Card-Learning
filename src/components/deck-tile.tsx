import { Pressable, StyleSheet, Text, View } from 'react-native';

import { FloatingEmoji } from '@/components/home-motion';
import type { Deck } from '@/lib/decks';
import { fonts, radii, surfaceAccent, surfaceTint } from '@/theme';
import { useTheme } from '@/theme-context';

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
  const { colors, scheme, shadow } = useTheme();
  const count = deck.words.length;
  const empty = count === 0;
  const tint = surfaceTint(deck.tint, scheme);
  const accent = surfaceAccent(deck.accent, scheme);
  const borderColor = selected ? colors.azulejo : softBorder(accent);
  const titleColor = scheme === 'dark' ? colors.ink : colors.azulejoDeep;

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected, selected, disabled: empty }}
      accessibilityLabel={`${deck.zh} ${deck.pt}，${count} 词`}
      disabled={empty}
      onPress={onPress}
      style={({ pressed }) => [
        styles.tile,
        shadow,
        deck.id === 'all' && styles.wide,
        {
          width,
          backgroundColor: tint,
          borderColor,
          borderWidth: selected ? 2 : 1,
          shadowOpacity: selected ? 0.08 : 0.025,
          elevation: selected ? 3 : 2,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 4 },
        },
        empty && styles.empty,
        pressed && !empty && styles.pressed,
      ]}
    >
      <View style={[styles.top, deck.id === 'all' && { gap: 6 }]}>
        <FloatingEmoji active={selected && !empty}>
          <Text style={styles.emoji}>{deck.emoji}</Text>
        </FloatingEmoji>
        {deck.id !== 'all' && !selected && (
          <Text style={[styles.count, { color: colors.inkSoft }]}>{count} 词</Text>
        )}
        {selected ? (
          <View style={[styles.check, { backgroundColor: colors.azulejo, borderColor: colors.line }]}>
            <Text style={[styles.checkMark, { color: colors.onAzulejo }]}>✓</Text>
          </View>
        ) : null}
      </View>
      <View style={{ flexShrink: 1 }}>
        <Text style={[styles.zh, { color: titleColor }]} numberOfLines={1}>
          {deck.zh}
        </Text>
        <Text style={[styles.pt, { color: colors.inkSoft }]} numberOfLines={1}>
          {deck.pt}
        </Text>
      </View>
      {deck.id === 'all' && <Text style={[styles.count, { color: colors.inkSoft }]}>{count} 词</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wide: { flexDirection: 'row', alignItems: 'center', gap: 12, justifyContent: 'space-between' },
  tile: {
    borderRadius: radii.md,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 2,
  },
  pressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.92,
    shadowOpacity: 0.04,
    elevation: 1,
  },
  empty: { opacity: 0.5 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  emoji: { fontSize: 25 },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  checkMark: { fontSize: 13, fontFamily: fonts.bodyBold },
  zh: { fontWeight: '600', fontFamily: fonts.display, fontSize: 17 },
  pt: { fontFamily: fonts.bodyMedium, fontSize: 12, opacity: 0.9 },
  count: { fontFamily: fonts.bodyBold, fontSize: 12 },
});
