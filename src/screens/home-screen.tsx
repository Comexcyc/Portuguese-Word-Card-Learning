import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { Estrela, PastelDeNata, Sardinha, TilePattern, Wave } from '@/components/art';
import { DeckPicker } from '@/components/deck-picker';
import { ScreenContainer } from '@/components/screen-container';
import { words } from '@/data/words';
import { ALL_DECK, type DeckId, decks, getDeck } from '@/lib/decks';
import { loadProgress } from '@/lib/progress-store';
import { SESSION_SIZE, countDeck } from '@/lib/study-session';
import { colors, fonts, radii } from '@/theme';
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
          <TilePattern width={width} height={heroHeight} />
          <View pointerEvents="none" style={styles.heroWash} />
          <View style={styles.arch}>
            <PastelDeNata size={112} />
          </View>
          <View pointerEvents="none" style={[styles.deco, { left: 22, top: 30 }]}>
            <Estrela size={26} />
          </View>
          <View pointerEvents="none" style={[styles.deco, { right: 24, top: 50 }]}>
            <Estrela size={20} color={colors.custard} />
          </View>
          <View pointerEvents="none" style={[styles.deco, { left: 18, bottom: 36 }]}>
            <Sardinha size={54} />
          </View>
          <View pointerEvents="none" style={[styles.deco, { right: 16, bottom: 46 }]}>
            <Sardinha size={44} flip color="#9CC6EE" />
          </View>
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
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !canStart }}
          disabled={!canStart}
          onPress={() => router.push({ pathname: '/study', params: { deck: deck.id } })}
          style={({ pressed }) => [styles.cta, !canStart && styles.ctaDisabled, pressed && styles.ctaPressed]}
        >
          <Text style={styles.ctaLabel}>Vamos lá! 开始学习</Text>
          <Text style={styles.ctaSub}>
            {canStart
              ? `${deck.emoji} ${deck.zh} · ${cue} · ${roundSize} 张一组`
              : `${deck.emoji} ${deck.zh} 暂无单词 · 请换一个场景`}
          </Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  heroWash: { ...StyleSheet.absoluteFill, backgroundColor: '#fff', opacity: 0.55 },
  arch: {
    width: 160,
    height: 166,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 20,
    backgroundColor: colors.tile,
    borderTopLeftRadius: 80,
    borderTopRightRadius: 80,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    borderWidth: 3,
    borderColor: colors.azulejo,
    marginBottom: 14,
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
  tileFooter: { height: 18, marginTop: 8 },
  bar: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 8,
    backgroundColor: colors.paper,
    borderTopWidth: 1.5,
    borderTopColor: colors.line,
    alignItems: 'center',
  },
  cta: {
    alignSelf: 'stretch',
    maxWidth: 520,
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: radii.lg,
    backgroundColor: colors.azulejo,
    borderBottomWidth: 5,
    borderBottomColor: colors.azulejoDeep,
  },
  ctaDisabled: { backgroundColor: colors.inkFaint, borderBottomColor: colors.inkSoft },
  ctaPressed: { transform: [{ translateY: 2 }], borderBottomWidth: 3 },
  ctaLabel: { fontFamily: fonts.displayBold, fontSize: 22, color: '#fff' },
  ctaSub: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.azulejoSoft, marginTop: 2 },
});
