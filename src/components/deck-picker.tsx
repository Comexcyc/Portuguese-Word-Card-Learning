import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { DeckTile } from '@/components/deck-tile';
import type { Deck, DeckId } from '@/lib/decks';
import { colors, fonts } from '@/theme';

const PADDING = 20;
const GAP = 14;
const MAX_WIDTH = 560;

type Props = {
  decks: Deck[];
  selected: DeckId;
  onSelect: (id: DeckId) => void;
};

/** Two-column grid of scene decks; the mixed deck spans the full width on top. */
export function DeckPicker({ decks, selected, onSelect }: Props) {
  const { width } = useWindowDimensions();
  const inner = Math.min(width, MAX_WIDTH) - PADDING * 2;
  const half = Math.floor((inner - GAP) / 2);
  const [mixed, ...rest] = decks;

  return (
    <View style={[styles.section, { width: inner }]} accessibilityRole="radiogroup">
      <Text style={styles.heading}>选择场景 · Escolhe uma cena</Text>
      <Text style={styles.sub}>同一场景的词放在一起学，更容易记住</Text>
      <DeckTile deck={mixed} width={inner} selected={selected === mixed.id} onPress={() => onSelect(mixed.id)} />
      <View style={styles.grid}>
        {rest.map((deck) => (
          <DeckTile
            key={deck.id}
            deck={deck}
            width={half}
            selected={selected === deck.id}
            onPress={() => onSelect(deck.id)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { alignSelf: 'center', gap: GAP },
  heading: { fontFamily: fonts.display, fontSize: 22, color: colors.azulejoDeep },
  sub: { marginTop: -6, fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.inkSoft, opacity: 0.92 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
});
