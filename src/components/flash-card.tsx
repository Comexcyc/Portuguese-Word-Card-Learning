import { useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { TilePattern } from '@/components/art';
import { FormasButton } from '@/components/formas-button';
import { PronunciationButtons } from '@/components/pronunciation-buttons';
import { WordVisual } from '@/components/word-visual';
import { getExampleClip, getWordClip } from '@/lib/audio-clips';
import { hasVariants } from '@/lib/variants';
import { frontText, posLabel } from '@/lib/word-display';
import { colors, fonts, radii } from '@/theme';
import type { Word } from '@/types/word';

type Props = {
  word: Word;
  flipped: boolean;
  onToggle: () => void;
  /** Opens the optional variants screen; only used when curated forms exist. */
  onOpenVariants?: () => void;
};

export function FlashCard({ word, flipped, onToggle, onOpenVariants }: Props) {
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
  const visualHeight = screenHeight < 720 ? 68 : 88;

  return (
    <View style={styles.wrapper}>
      <Animated.View
        pointerEvents={flipped ? 'none' : 'auto'}
        style={[styles.face, { transform: [{ perspective: 1000 }, { rotateY: frontRotate }] }]}
      >
        <Pressable
          onPress={onToggle}
          accessibilityRole="button"
          accessibilityLabel="翻面查看释义"
          style={StyleSheet.absoluteFill}
        />
        <TileBand />
        <View pointerEvents="none" style={styles.textBlock}>
          <View style={styles.tags}>
            {word.cefr ? <Tag label={word.cefr} /> : null}
            {pos ? <Tag label={pos} /> : null}
          </View>
          <Text style={styles.headword} adjustsFontSizeToFit numberOfLines={2}>
            {frontText(word)}
          </Text>
        </View>
        <View style={styles.audio}>
          <PronunciationButtons text={frontText(word)} clip={getWordClip(word.id)} />
        </View>
        <Text pointerEvents="none" style={styles.hint}>
          点击卡片翻面 · Toca para virar
        </Text>
      </Animated.View>

      <Animated.View
        pointerEvents={flipped ? 'auto' : 'none'}
        style={[styles.face, styles.back, { transform: [{ perspective: 1000 }, { rotateY: backRotate }] }]}
      >
        <Pressable
          onPress={onToggle}
          accessibilityRole="button"
          accessibilityLabel="翻回正面"
          style={StyleSheet.absoluteFill}
        />
        <TileBand />
        <View pointerEvents="none" style={[styles.textBlock, styles.backBlock]}>
          <WordVisual word={word} active={flipped} height={visualHeight} />
          <Text style={styles.meaningZh}>{word.meaningZh}</Text>
          <Text style={styles.meaningEn}>{word.meaningEn}</Text>
          {word.example ? (
            <View style={styles.exampleBox}>
              <Text style={styles.examplePt}>{word.example}</Text>
              {word.exampleZh ? <Text style={styles.exampleZh}>{word.exampleZh}</Text> : null}
              {word.exampleEn ? <Text style={styles.exampleEn}>{word.exampleEn}</Text> : null}
            </View>
          ) : null}
        </View>
        <View style={styles.backActions}>
          {word.example ? <PronunciationButtons text={word.example} clip={getExampleClip(word.id)} /> : null}
          {onOpenVariants && hasVariants(word.id) ? <FormasButton onPress={onOpenVariants} /> : null}
        </View>
      </Animated.View>
    </View>
  );
}

function TileBand() {
  return (
    <View pointerEvents="none" style={styles.band}>
      <TilePattern width={800} height={BAND} size={BAND} />
    </View>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <View style={styles.tag}>
      <Text style={styles.tagLabel}>{label}</Text>
    </View>
  );
}

const BAND = 26;

const styles = StyleSheet.create({
  wrapper: { flex: 1, width: '100%' },
  face: {
    ...StyleSheet.absoluteFill,
    backfaceVisibility: 'hidden',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: BAND + 24,
    paddingBottom: 24,
    gap: 14,
    borderRadius: radii.xl,
    backgroundColor: colors.tile,
    borderWidth: 2.5,
    borderColor: colors.azulejo,
    shadowColor: colors.azulejoDeep,
    shadowOpacity: 0.16,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  back: { backgroundColor: colors.azulejoMist },
  band: { position: 'absolute', top: 0, left: 0, right: 0, height: BAND, overflow: 'hidden' },
  tags: { flexDirection: 'row', gap: 8 },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: colors.custardSoft,
    borderWidth: 1.5,
    borderColor: colors.custard,
  },
  tagLabel: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.caramel },
  headword: {
    fontFamily: fonts.displayBold,
    fontSize: 46,
    lineHeight: 54,
    textAlign: 'center',
    color: colors.azulejoDeep,
  },
  audio: { marginTop: 8 },
  backActions: { alignItems: 'center', gap: 10 },
  hint: { position: 'absolute', bottom: 16, fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.inkFaint },
  meaningZh: { fontFamily: fonts.displayBold, fontSize: 34, textAlign: 'center', color: colors.azulejoDeep },
  meaningEn: { fontFamily: fonts.bodyMedium, fontSize: 20, textAlign: 'center', color: colors.inkSoft },
  textBlock: { alignItems: 'center', gap: 8 },
  backBlock: { alignSelf: 'stretch' },
  exampleBox: {
    marginTop: 4,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: radii.md,
    backgroundColor: colors.tile,
    borderLeftWidth: 4,
    borderLeftColor: colors.custard,
  },
  examplePt: { fontFamily: fonts.bodyItalic, fontSize: 18, lineHeight: 25, textAlign: 'center', color: colors.ink },
  exampleZh: {
    marginTop: 6,
    fontFamily: fonts.bodyMedium,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
    color: colors.azulejoDeep,
  },
  exampleEn: { marginTop: 2, fontFamily: fonts.body, fontSize: 14, lineHeight: 19, textAlign: 'center', color: colors.inkSoft },
});
