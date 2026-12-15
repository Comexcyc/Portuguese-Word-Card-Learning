import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { AppState, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { Estrela, LisboaTram, TilePattern, TorreBelem } from '@/components/art';
import { DeckPicker } from '@/components/deck-picker';
import { BouncingNata } from '@/components/home-motion';
import { ScreenContainer } from '@/components/screen-container';
import { words } from '@/data/words';
import { ALL_DECK, type DeckId, decks, getDeck } from '@/lib/decks';
import { loadProgress } from '@/lib/progress-store';
import { SESSION_SIZE, countDeck, countDue } from '@/lib/study-session';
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

  const refreshProgress = useCallback(() => {
    let alive = true;
    loadProgress()
      .then((map) => {
        if (alive) setSnapshot({ progress: map, at: Date.now() });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  useFocusEffect(
    useCallback(() => refreshProgress(), [refreshProgress]),
  );

  useEffect(() => {
    let cancelLoad: (() => void) | undefined;
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active') return;
      cancelLoad?.();
      cancelLoad = refreshProgress();
    });
    return () => {
      cancelLoad?.();
      sub.remove();
    };
  }, [refreshProgress]);

  const counts = useMemo(() => countDeck(deck.words, snapshot.progress, snapshot.at), [deck, snapshot]);
  const dueTotal = useMemo(() => countDue(words, snapshot.progress, snapshot.at), [snapshot]);
  const hasStudied = snapshot.progress.size > 0;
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

  const startScene = () => router.push({ pathname: '/study', params: { deck: deck.id } });
  const startFresh = () => router.push({ pathname: '/study', params: { deck: deck.id, mode: 'fresh' } });
  const startReview = () => router.push({ pathname: '/study', params: { mode: 'review' } });
  const startMatch = () => router.push({ pathname: '/study', params: { mode: 'match' } });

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

        <View style={[styles.review, { width: heroWidth, backgroundColor: colors.tile, borderColor: colors.line }, shadow]}>
          <View style={styles.reviewCopy}>
            <Text style={[styles.reviewTitle, { color: colors.azulejoDeep }]}>今日复习</Text>
            <Text style={[styles.reviewMeta, { color: colors.inkSoft }]}>
              {dueTotal > 0
                ? `${dueTotal} 个待复习`
                : hasStudied
                  ? '目前没有待复习的词'
                  : '学过的词会在到期后出现在这里'}
            </Text>
            <Text style={[styles.reviewPt, { color: colors.inkFaint }]}>Revisão de hoje · whole lexicon</Text>
          </View>
          {dueTotal > 0 ? (
            <View style={styles.reviewActions}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="翻卡复习"
                onPress={startReview}
                style={({ pressed }) => [
                  styles.reviewCta,
                  { backgroundColor: colors.sea },
                  pressed && { opacity: 0.76 },
                ]}
              >
                <Text style={[styles.reviewAction, { color: colors.onAzulejo }]}>翻卡复习 →</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="配对复习"
                onPress={startMatch}
                style={({ pressed }) => [
                  styles.reviewCtaSecondary,
                  { borderColor: colors.azulejo, backgroundColor: colors.tile },
                  pressed && { opacity: 0.76 },
                ]}
              >
                <Text style={[styles.reviewActionSecondary, { color: colors.azulejo }]}>
                  配对复习 · Emparelhar
                </Text>
              </Pressable>
            </View>
          ) : (
            <Pressable
              accessibilityRole="button"
              disabled={!canStart}
              onPress={hasStudied ? startFresh : startScene}
              style={({ pressed }) => [
                styles.reviewCta,
                { backgroundColor: colors.azulejo },
                (pressed || !canStart) && { opacity: 0.76 },
              ]}
            >
              <Text style={[styles.reviewAction, { color: colors.onAzulejo }]}>
                {hasStudied ? '学新词 →' : '开始学习 →'}
              </Text>
            </Pressable>
          )}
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
            onPress={startScene}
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
  review: {
    flexDirection: 'column',
    alignItems: 'stretch',
    gap: 12,
    borderRadius: radii.lg,
    borderWidth: 1,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  reviewCopy: { gap: 2 },
  reviewTitle: { fontFamily: fonts.displayBold, fontSize: 20 },
  reviewMeta: { fontFamily: fonts.bodyMedium, fontSize: 14 },
  reviewPt: { fontFamily: fonts.bodyMedium, fontSize: 12 },
  reviewActions: { gap: 8 },
  reviewCta: {
    borderRadius: radii.md,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  reviewCtaSecondary: {
    borderRadius: radii.md,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 1.5,
  },
  reviewAction: { fontWeight: '700', fontSize: 15 },
  reviewActionSecondary: { fontFamily: fonts.bodyBold, fontSize: 14 },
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
