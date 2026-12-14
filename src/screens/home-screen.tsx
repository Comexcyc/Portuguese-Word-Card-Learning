import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { AzulejoCorner, Estrela, LisboaTram, TilePattern, TorreBelem, Wave } from '@/components/art';
import { DeckPicker } from '@/components/deck-picker';
import {
  BouncingNata,
  BreathingPulse,
  SoftTileShimmer,
  SwimmingSardinha,
} from '@/components/home-motion';
import { ScreenContainer } from '@/components/screen-container';
import { words } from '@/data/words';
import { ALL_DECK, type DeckId, decks, getDeck } from '@/lib/decks';
import { loadProgress } from '@/lib/progress-store';
import { SESSION_SIZE, countDeck } from '@/lib/study-session';
import { colors, fonts, radii, shadow } from '@/theme';
import type { Progress } from '@/types/word';

export function HomeScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const heroHeight = Math.max(210, Math.min(280, Math.round(height * 0.3)));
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
  const cue = counts.learned === 0 ? '新词 · 还没学过' : `待复习 ${counts.due} · 新词 ${counts.fresh}`;

  return (
    <ScreenContainer edges={['top', 'left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={[styles.hero, { width, height: heroHeight }]}>
          <SoftTileShimmer width={width} height={heroHeight} />
          <View pointerEvents="none" style={[styles.deco, { left: 10, top: 12 }]}>
            <AzulejoCorner size={34} corner="tl" opacity={0.72} />
          </View>
          <View pointerEvents="none" style={[styles.deco, { right: 10, top: 12 }]}>
            <AzulejoCorner size={34} corner="tr" opacity={0.72} />
          </View>
          <View style={styles.arch}>
            <BouncingNata size={138} />
          </View>
          <View pointerEvents="none" style={[styles.deco, { left: 16, top: 44 }]}>
            <TorreBelem size={52} opacity={0.94} />
          </View>
          <View pointerEvents="none" style={[styles.deco, { right: 18, top: 38 }]}>
            <Estrela size={22} color={colors.custard} />
          </View>
          <View pointerEvents="none" style={[styles.deco, { right: 14, bottom: 42 }]}>
            <LisboaTram size={78} opacity={0.96} />
          </View>
          <SwimmingSardinha style={[styles.deco, { left: 16, bottom: 34 }]} size={48} />
          <View pointerEvents="none" style={styles.wave}>
            <Wave width={width} />
          </View>
        </View>

        <View style={styles.body}>
          <Text style={styles.greeting}>Olá! 👋</Text>
          <Text style={styles.title}>Portuguese Word Card</Text>
          <Text style={styles.titleZh}>葡语单词卡</Text>
          <Text style={styles.tagline}>
            像吃蛋挞一样，一口一个单词 · 欧洲葡语 pt-PT · {words.length} 词
          </Text>
        </View>

        <DeckPicker decks={decks} selected={deck.id} onSelect={setDeckId} />
        <View pointerEvents="none" style={styles.tileFooter}>
          <TilePattern width={width} height={18} size={18} />
        </View>
      </ScrollView>

      <View style={styles.bar}>
        <BreathingPulse active={canStart} style={styles.ctaWrap}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: !canStart }}
            disabled={!canStart}
            onPress={() => router.push({ pathname: '/study', params: { deck: deck.id } })}
            style={({ pressed }) => [
              styles.cta,
              !canStart && styles.ctaDisabled,
              pressed && canStart && styles.ctaPressed,
            ]}
          >
            <Text style={[styles.ctaMark, !canStart && styles.ctaMarkDisabled]}>★</Text>
            <Text style={[styles.ctaLabel, !canStart && styles.ctaLabelDisabled]}>Vamos lá! 开始学习</Text>
            <Text style={[styles.ctaSub, !canStart && styles.ctaSubDisabled]}>
              {canStart
                ? `${deck.emoji} ${deck.zh} · ${cue} · ${roundSize} 张一组`
                : `${deck.emoji} ${deck.zh} 暂无单词 · 请换一个场景`}
            </Text>
          </Pressable>
        </BreathingPulse>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  /** Transparent hit/layout box — tart sits on the azulejo hero, no white plate. */
  arch: {
    width: 140,
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  deco: { position: 'absolute' },
  wave: { position: 'absolute', bottom: -1, left: 0 },
  body: { alignItems: 'center', paddingHorizontal: 24, gap: 4 },
  greeting: { fontFamily: fonts.displayMedium, fontSize: 20, color: colors.caramel },
  title: { fontFamily: fonts.displayBold, fontSize: 30, color: colors.azulejoDeep, textAlign: 'center' },
  titleZh: { fontFamily: fonts.display, fontSize: 24, color: colors.azulejo, textAlign: 'center' },
  tagline: {
    marginTop: 6,
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.inkSoft,
    textAlign: 'center',
  },
  scroll: { paddingBottom: 24, gap: 16 },
  tileFooter: { height: 18, marginTop: 8, overflow: 'hidden' },
  bar: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 10,
    backgroundColor: colors.paper,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    alignItems: 'center',
  },
  ctaWrap: {
    alignSelf: 'stretch',
    maxWidth: 520,
  },
  cta: {
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: radii.xl,
    backgroundColor: colors.azulejoSoft,
    borderWidth: 1.5,
    borderColor: '#B7CBE8',
    ...shadow,
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  ctaDisabled: {
    backgroundColor: colors.azulejoMist,
    borderColor: colors.line,
    shadowOpacity: 0.03,
    elevation: 0,
  },
  ctaPressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.92,
    shadowOpacity: 0.05,
    elevation: 1,
  },
  ctaMark: {
    fontFamily: fonts.displayMedium,
    fontSize: 14,
    lineHeight: 17,
    color: colors.azulejo,
    opacity: 0.88,
  },
  ctaMarkDisabled: { color: colors.inkFaint, opacity: 0.7 },
  ctaLabel: {
    fontFamily: fonts.displayBold,
    fontSize: 22,
    lineHeight: 28,
    color: colors.azulejoDeep,
    textAlign: 'center',
  },
  ctaLabelDisabled: { color: colors.inkSoft },
  ctaSub: {
    marginTop: 2,
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
    color: colors.inkSoft,
    opacity: 0.9,
    textAlign: 'center',
  },
  ctaSubDisabled: { color: colors.inkFaint, opacity: 0.85 },
});
