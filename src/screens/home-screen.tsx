import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { Estrela, LisboaTram, TilePattern, TorreBelem } from '@/components/art';
import { DeckPicker } from '@/components/deck-picker';
import { BouncingNata } from '@/components/home-motion';
import { ScreenContainer } from '@/components/screen-container';
import { words } from '@/data/words';
import { ALL_DECK, type DeckId, decks, getDeck } from '@/lib/decks';
import { loadProgress } from '@/lib/progress-store';
import { SESSION_SIZE, countDeck } from '@/lib/study-session';
import { fonts, radii } from '@/theme';
import { useTheme } from '@/theme-context';
import type { Progress } from '@/types/word';

export function HomeScreen() {
  const router = useRouter();
  const { colors, shadow } = useTheme();
  const width = Math.min(useWindowDimensions().width, 560);
  const [deckId, setDeckId] = useState<DeckId>(ALL_DECK);
  const deck = getDeck(deckId);
  const count = deck.words.length;
  const canStart = count > 0;
  const roundSize = Math.min(SESSION_SIZE, count);
  const [snapshot, setSnapshot] = useState<{ progress: ReadonlyMap<string, Progress>; at: number }>({
    progress: new Map(),
    at: 0,
  });

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      loadProgress()
        .then((map) => {
          if (!cancelled) setSnapshot({ progress: map, at: Date.now() });
        })
        .catch(() => {});
      return () => {
        cancelled = true;
      };
    }, []),
  );

  const counts = useMemo(() => countDeck(deck.words, snapshot.progress, snapshot.at), [deck, snapshot]);
  const narrow = width < 360;
  const heroWidth = width - 40;
  const due = Math.min(counts.due, roundSize);
  const fresh = Math.min(counts.fresh, roundSize - due);
  const cue = [
    due && `复习 ${due}`,
    fresh && `新词 ${fresh}`,
    roundSize - due - fresh && `温习 ${roundSize - due - fresh}`,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <ScreenContainer edges={['top', 'left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={[styles.row, { width: heroWidth }]}>
          <Text style={[styles.brand, { color: colors.azulejoDeep }]}>葡语单词卡</Text>
          <Text style={[styles.meta, { color: colors.inkSoft }]}>欧洲葡语 · A1 – B1</Text>
        </View>
        <View style={[styles.hero, { width: heroWidth, backgroundColor: colors.heroWash }]}>
          <View pointerEvents="none" style={styles.pattern}>
            <TilePattern
              width={heroWidth}
              height={180}
              size={44}
              color={colors.azulejo}
              background={colors.tile}
            />
          </View>
          <View pointerEvents="none" style={styles.star}>
            <Estrela size={18} color={colors.custard} />
          </View>
          <View>
            <Text style={[styles.title, { color: colors.azulejoDeep }]}>Olá!</Text>
            <Text style={[styles.copy, { color: colors.azulejoDeep }]}>今天，学点葡语吧</Text>
          </View>
          <BouncingNata size={narrow ? 88 : 118} />
        </View>
        <View style={[styles.row, { width: heroWidth }]}>
          <TorreBelem size={34} />
          <View style={styles.stats}>
            <Text style={[styles.stat, { color: colors.ink }]}>
              已学 {snapshot.progress.size} / {words.length}
            </Text>
            <View style={[styles.track, { backgroundColor: colors.azulejoSoft }]}>
              <View
                style={[styles.fill, { width: `${(100 * snapshot.progress.size) / words.length}%`, backgroundColor: colors.sea }]}
              />
            </View>
          </View>
          <LisboaTram size={48} />
        </View>
        <DeckPicker decks={decks} selected={deck.id} onSelect={setDeckId} />
      </ScrollView>
      <View style={[styles.bar, { backgroundColor: colors.tile, borderColor: colors.line }]}>
        <View style={[styles.row, { width: heroWidth }]}>
          <View style={styles.stats}>
            <Text numberOfLines={1} style={[styles.stat, { color: colors.ink }]}>
              {deck.zh} · {roundSize} 张
            </Text>
            <Text numberOfLines={2} style={[styles.meta, { color: colors.inkSoft }]}>
              {cue || '暂无单词'}
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            disabled={!canStart}
            onPress={() => router.push({ pathname: '/study', params: { deck: deck.id } })}
            style={({ pressed }) => [
              styles.cta,
              shadow,
              { backgroundColor: colors.azulejo },
              (pressed || !canStart) && { opacity: 0.76 },
            ]}
          >
            <Text style={[styles.action, { color: colors.onAzulejo }]}>开始学习 →</Text>
          </Pressable>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: { paddingVertical: 20, alignItems: 'center', gap: 18 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  brand: { fontWeight: '700', fontSize: 21 },
  meta: { fontFamily: fonts.bodyBold, fontSize: 13 },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    overflow: 'hidden',
    borderRadius: radii.lg,
    minHeight: 148,
    padding: 10,
  },
  pattern: { ...StyleSheet.absoluteFill, opacity: 0.085 },
  star: { position: 'absolute', right: '38%', top: 25 },
  title: { fontFamily: fonts.displayBold, fontSize: 50 },
  copy: { fontWeight: '600', fontSize: 16 },
  stats: { flex: 1, gap: 5 },
  stat: { fontWeight: '600', fontSize: 15 },
  track: { height: 6, borderRadius: 4, overflow: 'hidden' },
  fill: { height: 6 },
  bar: {
    alignItems: 'center',
    borderTopWidth: 1,
    paddingVertical: 14,
  },
  cta: {
    borderRadius: radii.md,
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  action: { fontWeight: '700', fontSize: 17 },
});
