import { useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

import { PronunciationButtons } from '@/components/pronunciation-buttons';
import { frontText, posLabel } from '@/lib/word-display';
import type { Word } from '@/types/word';

type Props = {
  word: Word;
  flipped: boolean;
  onToggle: () => void;
};

export function FlashCard({ word, flipped, onToggle }: Props) {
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
        <View pointerEvents="none" style={styles.textBlock}>
          <Text style={styles.headword}>{frontText(word)}</Text>
          {pos ? <Text style={styles.pos}>{pos}</Text> : null}
        </View>
        <View style={styles.audio}>
          <PronunciationButtons text={frontText(word)} />
        </View>
        <Text pointerEvents="none" style={styles.hint}>
          点击卡片翻面 · Tap to flip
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
        <View pointerEvents="none" style={styles.textBlock}>
          <Text style={styles.meaningZh}>{word.meaningZh}</Text>
          <Text style={styles.meaningEn}>{word.meaningEn}</Text>
          {word.example ? <Text style={styles.examplePt}>{word.example}</Text> : null}
        </View>
        {word.example ? <PronunciationButtons text={word.example} /> : null}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, width: '100%' },
  face: {
    ...StyleSheet.absoluteFill,
    backfaceVisibility: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
    borderRadius: 24,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#D9E2EC',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  back: { backgroundColor: '#F5FAFF' },
  headword: { fontSize: 42, fontWeight: '700', textAlign: 'center', color: '#102A43' },
  pos: { fontSize: 16, color: '#829AB1', fontStyle: 'italic' },
  audio: { marginTop: 12 },
  hint: { position: 'absolute', bottom: 18, fontSize: 13, color: '#9FB3C8' },
  meaningZh: { fontSize: 34, fontWeight: '700', textAlign: 'center', color: '#102A43' },
  meaningEn: { fontSize: 20, textAlign: 'center', color: '#486581' },
  textBlock: { alignItems: 'center', gap: 12 },
  examplePt: { marginTop: 8, fontSize: 18, fontStyle: 'italic', textAlign: 'center', color: '#243B53' },
});
