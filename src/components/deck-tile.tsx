import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Deck } from '@/lib/decks';
import { colors, fonts, radii } from '@/theme';

type Props = {
  deck: Deck;
  selected: boolean;
  width: number;
  onPress: () => void;
};

export function DeckTile({ deck, selected, width, onPress }: Props) {
  const count = deck.words.length;
  const empty = count === 0;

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
          borderColor: selected ? colors.azulejo : deck.accent,
          borderWidth: selected ? 3 : 1.5,
          borderBottomWidth: selected ? 6 : 4,
        },
        empty && styles.empty,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.top}>
        <Text style={styles.emoji}>{deck.emoji}</Text>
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
  tile: { borderRadius: radii.md, paddingVertical: 12, paddingHorizontal: 14, gap: 1 },
  pressed: { transform: [{ translateY: 2 }] },
  empty: { opacity: 0.5 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  emoji: { fontSize: 28 },
  check: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.azulejo,
  },
  checkMark: { color: '#fff', fontSize: 13, fontFamily: fonts.bodyBold },
  zh: { marginTop: 4, fontFamily: fonts.displayBold, fontSize: 18, color: colors.azulejoDeep },
  pt: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.inkSoft },
  count: { marginTop: 4, fontFamily: fonts.bodyBold, fontSize: 12 },
});
