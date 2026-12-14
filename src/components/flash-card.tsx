import { useEffect, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { TilePattern } from '@/components/art';
import { FormasButton } from '@/components/formas-button';
import { PronunciationButtons } from '@/components/pronunciation-buttons';
import { WordVisual } from '@/components/word-visual';
import { getExampleClip, getWordClip } from '@/lib/audio-clips';
import { hasVariants } from '@/lib/variants';
import { frontText, posLabel } from '@/lib/word-display';
import { fonts, radii } from '@/theme';
import { useTheme } from '@/theme-context';
import type { Word } from '@/types/word';

type Props = {
  word: Word;
  flipped: boolean;
  onToggle: () => void;
  /** Opens the optional variants screen; only used when curated forms exist. */
  onOpenVariants?: () => void;
};

export function FlashCard({ word, flipped, onToggle, onOpenVariants }: Props) {
  const { colors } = useTheme();
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(progress, {
      toValue: flipped ? 1 : 0,
      duration: 280,
      useNativeDriver: true,
    }).start();
  }, [flipped, progress]);

  const frontRotate = progress.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const backRotate = progress.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });
  const pos = posLabel(word);
  const { height: screenHeight } = useWindowDimensions();
  const visualHeight = screenHeight < 720 ? 54 : 76;

  const faceStyle = {
    backgroundColor: colors.tile,
    borderColor: colors.line,
    shadowColor: colors.azulejoDeep,
  };

  return (
    <View style={styles.wrapper}>
      <Animated.View
        accessibilityElementsHidden={flipped}
        aria-hidden={flipped}
        pointerEvents={flipped ? 'none' : 'auto'}
        style={[styles.face, faceStyle, { transform: [{ perspective: 1000 }, { rotateY: frontRotate }] }]}
      >
        <Pressable
          onPress={onToggle}
          accessibilityRole="button"
          accessibilityLabel="翻面查看释义"
          style={StyleSheet.absoluteFill}
        />
        <TileBand color={colors.azulejo} background={colors.tile} />
        <View pointerEvents="none" style={styles.textBlock}>
          <View style={styles.tags}>
            {word.cefr ? <Tag label={word.cefr} /> : null}
            {pos ? <Tag label={pos} /> : null}
          </View>
          <Text style={[styles.headword, { color: colors.azulejoDeep }]} adjustsFontSizeToFit numberOfLines={2}>
            {frontText(word)}
          </Text>
        </View>
        <View style={styles.audio}>
          <PronunciationButtons text={frontText(word)} clip={getWordClip(word.id)} />
        </View>
        <Text pointerEvents="none" style={[styles.hint, { color: colors.inkSoft }]}>
          点击卡片翻面 · Toca para virar
        </Text>
      </Animated.View>

      <Animated.View
        accessibilityElementsHidden={!flipped}
        aria-hidden={!flipped}
        pointerEvents={flipped ? 'auto' : 'none'}
        style={[
          styles.face,
          faceStyle,
          { backgroundColor: colors.cardBack },
          { transform: [{ perspective: 1000 }, { rotateY: backRotate }] },
        ]}
      >
        {/*
          Same as the front: face-level absoluteFill so padding/edges flip too. A second fill
          inside the scroll host covers the content box; box-none keeps audio / Formas tappable.
        */}
        <Pressable
          onPress={onToggle}
          accessibilityRole="button"
          accessibilityLabel="翻回正面"
          style={StyleSheet.absoluteFill}
        />
        <TileBand color={colors.azulejo} background={colors.tile} />
        <ScrollView
          style={styles.backScroll}
          contentContainerStyle={styles.backScrollContent}
          pointerEvents="box-none"
        >
          <View style={styles.backFlipHost}>
            <Pressable
              onPress={onToggle}
              importantForAccessibility="no"
              style={StyleSheet.absoluteFill}
            />
            <View pointerEvents="box-none" style={styles.backColumn}>
              <View pointerEvents="none" style={[styles.textBlock, styles.backBlock]}>
                <WordVisual word={word} active={flipped} height={visualHeight} />
                <Text style={[styles.meaningZh, { color: colors.azulejoDeep }]}>{word.meaningZh}</Text>
                <Text style={[styles.meaningEn, { color: colors.inkSoft }]}>{word.meaningEn}</Text>
                {word.example ? (
                  <View
                    style={[
                      styles.exampleBox,
                      { backgroundColor: colors.tile, borderLeftColor: colors.custard },
                    ]}
                  >
                    <Text style={[styles.examplePt, { color: colors.ink }]}>{word.example}</Text>
                    {word.exampleZh ? (
                      <Text style={[styles.exampleZh, { color: colors.azulejoDeep }]}>{word.exampleZh}</Text>
                    ) : null}
                    {word.exampleEn ? (
                      <Text style={[styles.exampleEn, { color: colors.inkSoft }]}>{word.exampleEn}</Text>
                    ) : null}
                  </View>
                ) : null}
              </View>
              <View style={styles.backActions}>
                {word.example ? (
                  <PronunciationButtons text={word.example} clip={getExampleClip(word.id)} />
                ) : null}
                {onOpenVariants && hasVariants(word.id) ? <FormasButton onPress={onOpenVariants} /> : null}
              </View>
            </View>
          </View>
        </ScrollView>
      </Animated.View>
    </View>
  );
}

function TileBand({ color, background }: { color: string; background: string }) {
  return (
    <View pointerEvents="none" style={styles.band}>
      <TilePattern width={800} height={BAND} size={BAND} color={color} background={background} />
    </View>
  );
}

function Tag({ label }: { label: string }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.tag, { backgroundColor: colors.custardSoft, borderColor: colors.custard }]}>
      <Text style={[styles.tagLabel, { color: colors.tagInk }]}>{label}</Text>
    </View>
  );
}

const BAND = 16;

const styles = StyleSheet.create({
  wrapper: { flex: 1, width: '100%' },
  face: {
    ...StyleSheet.absoluteFill,
    backfaceVisibility: 'hidden',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingTop: BAND + 12,
    paddingBottom: 14,
    gap: 14,
    borderRadius: radii.xl,
    borderWidth: 1,
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  band: { position: 'absolute', top: 0, left: 0, right: 0, height: BAND, overflow: 'hidden' },
  tags: { flexDirection: 'row', gap: 8 },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 1.5,
  },
  tagLabel: { fontFamily: fonts.bodyBold, fontSize: 13 },
  headword: {
    fontFamily: fonts.displayBold,
    fontSize: 46,
    lineHeight: 54,
    textAlign: 'center',
  },
  audio: { marginTop: 8 },
  backScroll: { alignSelf: 'stretch', flex: 1 },
  backScrollContent: { flexGrow: 1 },
  backFlipHost: { flexGrow: 1, alignSelf: 'stretch' },
  backColumn: { flexGrow: 1, justifyContent: 'center', gap: 12 },
  backActions: { alignItems: 'center', gap: 10 },
  hint: {
    position: 'absolute',
    bottom: 16,
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
  },
  meaningZh: { fontFamily: fonts.displayBold, fontSize: 28, textAlign: 'center' },
  meaningEn: { fontFamily: fonts.bodyMedium, fontSize: 17, textAlign: 'center' },
  textBlock: { alignItems: 'center', gap: 8 },
  backBlock: { alignSelf: 'stretch' },
  exampleBox: {
    marginTop: 4,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: radii.md,
    borderLeftWidth: 4,
  },
  examplePt: {
    fontFamily: fonts.bodyItalic,
    fontSize: 18,
    lineHeight: 25,
    textAlign: 'center',
  },
  exampleZh: {
    marginTop: 6,
    fontFamily: fonts.bodyMedium,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
  },
  exampleEn: {
    marginTop: 2,
    fontFamily: fonts.body,
    fontSize: 14,
    lineHeight: 19,
    textAlign: 'center',
  },
});
