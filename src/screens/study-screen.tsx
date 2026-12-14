import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { TilePattern } from '@/components/art';
import { FlashCard } from '@/components/flash-card';
import { GradeButtons } from '@/components/grade-buttons';
import { ProgressTrack } from '@/components/progress-track';
import { ScreenContainer } from '@/components/screen-container';
import { ALL_DECK, getDeck, getSceneDeck } from '@/lib/decks';
import { loadProgress, recordGrade } from '@/lib/progress-store';
import { stopSpeaking } from '@/lib/speech';
import {
  type ProgressMap,
  type StudySession,
  createSession,
  gradeCurrent,
  isComplete,
  pickSessionWords,
} from '@/lib/study-session';
import { SummaryView } from '@/screens/summary-view';
import { colors, fonts, radii } from '@/theme';
import type { Grade, Progress } from '@/types/word';

export function StudyScreen() {
  const router = useRouter();
  const { deck: deckParam } = useLocalSearchParams<{ deck?: string }>();
  const deck = getDeck(deckParam);
  const [session, setSession] = useState<StudySession | undefined>();
  const [flipped, setFlipped] = useState(false);
  const progress = useRef<Map<string, Progress>>(new Map());

  const startRound = useCallback(
    (map: ProgressMap) => {
      setFlipped(false);
      setSession(createSession(pickSessionWords(deck.words, map)));
    },
    [deck],
  );

  useEffect(() => {
    let cancelled = false;
    loadProgress()
      .then((map) => {
        if (cancelled) return;
        progress.current = map;
        startRound(map);
      })
      .catch(() => {
        if (!cancelled) startRound(progress.current);
      });
    return () => {
      cancelled = true;
    };
  }, [startRound]);

  useEffect(() => stopSpeaking, []);

  const onGrade = useCallback(
    (grade: Grade) => {
      if (!session) return;
      const current = session.queue[0];
      if (current) {
        const next = recordGrade(progress.current.get(current.id), current.id, grade);
        progress.current.set(current.id, next);
      }
      stopSpeaking();
      setFlipped(false);
      setSession(gradeCurrent(session, grade));
    },
    [session],
  );

  const restart = useCallback(() => startRound(progress.current), [startRound]);

  if (deck.words.length > 0 && !session) {
    return (
      <ScreenContainer edges={['bottom', 'left', 'right']}>
        <TileStrip />
        <View style={styles.empty}>
          <ActivityIndicator color={colors.azulejo} />
        </View>
      </ScreenContainer>
    );
  }

  if (deck.words.length === 0 || !session) {
    return (
      <ScreenContainer edges={['bottom', 'left', 'right']}>
        <TileStrip />
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>{deck.emoji}</Text>
          <Text style={styles.emptyTitle}>这个卡组还没有单词</Text>
          <Text style={styles.emptySub}>Ainda não há palavras · 换一个场景试试</Text>
          <Pressable accessibilityRole="button" style={styles.emptyButton} onPress={() => router.back()}>
            <Text style={styles.emptyButtonLabel}>返回选择场景 · Voltar</Text>
          </Pressable>
        </View>
      </ScreenContainer>
    );
  }

  if (isComplete(session)) {
    return (
      <SummaryView
        total={session.total}
        missed={session.missedIds.length}
        onRestart={restart}
        onHome={() => router.back()}
      />
    );
  }

  const word = session.queue[0];
  const done = session.knownCount;
  const sceneDeck = deck.id === ALL_DECK ? getSceneDeck(word.scene) : undefined;

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      <TileStrip />
      <View style={styles.container}>
        <ProgressTrack done={done} total={session.total} />
        {sceneDeck ? (
          <View style={styles.deckRow}>
            <View style={[styles.chip, { backgroundColor: sceneDeck.tint, borderColor: sceneDeck.accent }]}>
              <Text style={styles.chipLabel}>
                {sceneDeck.emoji} {sceneDeck.zh}
              </Text>
            </View>
          </View>
        ) : null}

        <View style={styles.cardArea}>
          <FlashCard
            key={`${word.id}-${session.step}`}
            word={word}
            flipped={flipped}
            onToggle={() => setFlipped((f) => !f)}
            onOpenVariants={() => router.push({ pathname: '/variants', params: { wordId: word.id } })}
          />
        </View>

        <Text style={styles.prompt}>{flipped ? '这个词你记得多牢？' : '先回想，再翻面核对'}</Text>
        <GradeButtons disabled={!flipped} onGrade={onGrade} />
      </View>
    </ScreenContainer>
  );
}

function TileStrip() {
  const { width } = useWindowDimensions();
  return (
    <View pointerEvents="none" style={styles.strip}>
      <TilePattern width={width} height={14} size={14} />
    </View>
  );
}

const styles = StyleSheet.create({
  strip: { height: 14, overflow: 'hidden' },
  container: { flex: 1, padding: 20, gap: 14 },
  deckRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  chip: { paddingVertical: 4, paddingHorizontal: 12, borderRadius: radii.lg, borderWidth: 1.5 },
  chipLabel: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.azulejoDeep },
  cardArea: { flex: 1 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 8 },
  emptyEmoji: { fontSize: 56 },
  emptyTitle: { fontFamily: fonts.displayBold, fontSize: 24, color: colors.azulejoDeep },
  emptySub: { fontFamily: fonts.bodyMedium, fontSize: 15, color: colors.inkSoft, textAlign: 'center' },
  emptyButton: {
    marginTop: 16,
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: radii.lg,
    backgroundColor: colors.azulejo,
    borderBottomWidth: 5,
    borderBottomColor: colors.azulejoDeep,
  },
  emptyButtonLabel: { fontFamily: fonts.displayBold, fontSize: 18, color: '#fff' },
  prompt: { textAlign: 'center', fontFamily: fonts.bodyMedium, fontSize: 15, color: colors.inkSoft },
});
