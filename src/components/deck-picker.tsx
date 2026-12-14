import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { DeckTile } from '@/components/deck-tile';
import type { Deck, DeckId } from '@/lib/decks';
import { fonts } from '@/theme';
import { useTheme } from '@/theme-context';

const PADDING = 20;
const GAP = 12;
const MAX_WIDTH = 560;

type Props = {
  decks: Deck[];
  selected: DeckId;
  onSelect: (id: DeckId) => void;
};

/** Two-column grid of scene decks; the mixed deck spans the full width on top. */
export function DeckPicker({ decks, selected, onSelect }: Props) {
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const inner = Math.min(width, MAX_WIDTH) - PADDING * 2;
  const half = Math.floor((inner - GAP) / 2);
  const [mixed, ...rest] = decks;

  return (
    <View style={[styles.section, { width: inner }]} accessibilityRole="radiogroup">
      <Text style={[styles.heading, { color: colors.azulejoDeep }]}>选择场景</Text>
      <DeckTile
        deck={mixed}
        width={inner}
        selected={selected === mixed.id}
        onPress={() => onSelect(mixed.id)}
      />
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
  heading: { fontFamily: fonts.display, fontSize: 20, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP },
});
