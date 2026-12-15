import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { DeferChoice } from '@/components/defer-choice';
import { Pictogram } from '@/components/pictogram';
import { FlashCard } from '@/components/flash-card';
import { GradeButtons } from '@/components/grade-buttons';
import { ProgressTrack } from '@/components/progress-track';
import { ScreenContainer } from '@/components/screen-container';
import { words } from '@/data/words';
import { ALL_DECK, getDeck, getSceneDeck } from '@/lib/decks';
import { loadProgress, recordGrade } from '@/lib/progress-store';
import { stopSpeaking } from '@/lib/speech';
import {
  type ProgressMap,
  type StudySession,
  countDue,
  createSession,
  deferCurrent,
  gradeCurrent,
  handledCount,
  isComplete,
  pickFreshWords,
  pickReviewWords,
  pickSessionWords,
  retryCurrent,
} from '@/lib/study-session';
import { SummaryView } from '@/screens/summary-view';
import { fonts, radii, surfaceAccent, surfaceTint } from '@/theme';
import { useTheme } from '@/theme-context';
import type { Grade, Progress } from '@/types/word';

export function StudyScreen() {
  const router = useRouter();
  const { colors, scheme } = useTheme();
  const { deck: deckParam, mode: modeParam } = useLocalSearchParams<{ deck?: string; mode?: string }>();
  const reviewMode = modeParam === 'review';
  const freshMode = modeParam === 'fresh';
  const deck = getDeck(reviewMode ? ALL_DECK : deckParam);
  const pool = reviewMode ? words : deck.words;
  const [session, setSession] = useState<StudySession | undefined>();
  const [flipped, setFlipped] = useState(false);
  const [ready, setReady] = useState(false);
  const progress = useRef<Map<string, Progress>>(new Map());

  const startRound = useCallback(
    (map: ProgressMap) => {
      setFlipped(false);
      const picked = reviewMode
        ? pickReviewWords(pool, map)
        : freshMode
          ? pickFreshWords(pool, map)
          : pickSessionWords(pool, map);
      setSession(createSession(picked));
      setReady(true);
    },
    [pool, reviewMode, freshMode],
  );

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    setSession(undefined);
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
      if (!session || session.awaitingDeferChoice) return;
      const current = session.queue[0];
      if (current) {
        const next = recordGrade(progress.current.get(current.id), current.id, grade);
        progress.current.set(current.id, next);
      }
      stopSpeaking();
      const nextSession = gradeCurrent(session, grade);
      // Keep the card face-up while the defer/retry choice is on screen.
      if (!nextSession.awaitingDeferChoice) setFlipped(false);
      setSession(nextSession);
    },
    [session],
  );

  const onDefer = useCallback(() => {
    if (!session?.awaitingDeferChoice) return;
    stopSpeaking();
    setFlipped(false);
    setSession(deferCurrent(session));
  }, [session]);

  const onRetry = useCallback(() => {
    if (!session?.awaitingDeferChoice) return;
    stopSpeaking();
    setFlipped(false);
    setSession(retryCurrent(session));
  }, [session]);

  const restart = useCallback(() => startRound(progress.current), [startRound]);

  if (!ready || !session) {
    return (
      <ScreenContainer edges={['bottom', 'left', 'right']}>
        <View style={styles.empty}>
          <ActivityIndicator color={colors.azulejo} />
        </View>
      </ScreenContainer>
    );
  }

  if (pool.length === 0) {
    return (
      <ScreenContainer edges={['bottom', 'left', 'right']}>
        <View style={styles.empty}>
          <Pictogram name={deck.emoji} size={56} />
          <Text style={[styles.emptyTitle, { color: colors.azulejoDeep }]}>这个卡组还没有单词</Text>
          <Text style={[styles.emptySub, { color: colors.inkSoft }]}>
            Ainda não há palavras · 换一个场景试试
          </Text>
          <Pressable
            accessibilityRole="button"
            style={[
              styles.emptyButton,
              { backgroundColor: colors.azulejo, borderBottomColor: colors.azulejoDeep },
            ]}
            onPress={() => router.back()}
          >
            <Text style={[styles.emptyButtonLabel, { color: colors.onAzulejo }]}>返回选择场景 · Voltar</Text>
          </Pressable>
        </View>
      </ScreenContainer>
    );
  }

  if (reviewMode && session.total === 0) {
    return (
      <ScreenContainer edges={['bottom', 'left', 'right']}>
        <View style={styles.empty}>
          <Pictogram name="🐟" size={56} />
          <Text style={[styles.emptyTitle, { color: colors.azulejoDeep }]}>目前没有待复习的词</Text>
          <Text style={[styles.emptySub, { color: colors.inkSoft }]}>
            Nada para rever · 回去学点新词吧
          </Text>
          <Pressable
            accessibilityRole="button"
            style={[
              styles.emptyButton,
              { backgroundColor: colors.azulejo, borderBottomColor: colors.azulejoDeep },
            ]}
            onPress={() => router.back()}
          >
            <Text style={[styles.emptyButtonLabel, { color: colors.onAzulejo }]}>返回首页 · Início</Text>
          </Pressable>
        </View>
      </ScreenContainer>
    );
  }

  if (freshMode && session.total === 0) {
    return (
      <ScreenContainer edges={['bottom', 'left', 'right']}>
        <View style={styles.empty}>
          <Pictogram name={deck.emoji} size={56} />
          <Text style={[styles.emptyTitle, { color: colors.azulejoDeep }]}>暂时没有新词</Text>
          <Text style={[styles.emptySub, { color: colors.inkSoft }]}>
            Já aprendeste tudo aqui · 试试复习或换个场景
          </Text>
          <Pressable
            accessibilityRole="button"
            style={[
              styles.emptyButton,
              { backgroundColor: colors.azulejo, borderBottomColor: colors.azulejoDeep },
            ]}
            onPress={() => router.back()}
          >
            <Text style={[styles.emptyButtonLabel, { color: colors.onAzulejo }]}>返回首页 · Início</Text>
          </Pressable>
        </View>
      </ScreenContainer>
    );
  }

  if (isComplete(session)) {
    // Use in-memory progress (already updated on each grade) so due counts ignore in-flight writes.
    const remainingDue = reviewMode ? countDue(words, progress.current, Date.now()) : 0;
    return (
      <SummaryView
        mode={reviewMode ? 'review' : 'study'}
        total={session.total}
        missed={session.missedIds.length}
        deferred={session.deferredIds.length}
        remainingDue={remainingDue}
        onRestart={restart}
        onHome={() => router.back()}
        onLearnNew={() => router.replace({ pathname: '/study', params: { mode: 'fresh' } })}
      />
    );
  }

  const word = session.queue[0];
  const done = handledCount(session);
  const choosing = session.awaitingDeferChoice;
  const sceneDeck = reviewMode || freshMode || deck.id === ALL_DECK ? getSceneDeck(word.scene) : undefined;

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      <View style={styles.container}>
        <ProgressTrack done={done} total={session.total} />
        {sceneDeck ? (
          <View style={styles.deckRow}>
            <View
              style={[
                styles.chip,
                {
                  backgroundColor: surfaceTint(sceneDeck.tint, scheme),
                  borderColor: surfaceAccent(sceneDeck.accent, scheme),
                },
              ]}
            >
              <Pictogram name={sceneDeck.emoji} size={18} />
              <Text style={[styles.chipLabel, { color: colors.azulejoDeep }]}>{sceneDeck.zh}</Text>
            </View>
          </View>
        ) : null}

        <View style={styles.cardArea}>
          <FlashCard
            key={`${word.id}-${session.step}`}
            word={word}
            flipped={flipped}
            onToggle={() => {
              if (choosing) return;
              stopSpeaking();
              setFlipped((f) => !f);
            }}
            onOpenVariants={() => router.push({ pathname: '/variants', params: { wordId: word.id } })}
          />
        </View>

        {flipped ? (
          choosing ? (
            <>
              <Text style={[styles.prompt, { color: colors.inkSoft }]}>
                本轮再试，还是留到下次？ · Outra vez ou deixar?
              </Text>
              <DeferChoice onDefer={onDefer} onRetry={onRetry} />
            </>
          ) : (
            <>
              <Text style={[styles.prompt, { color: colors.inkSoft }]}>这个词你记得多牢？</Text>
              <GradeButtons disabled={!flipped || choosing} onGrade={onGrade} />
            </>
          )
        ) : (
          <Pressable
            accessibilityRole="button"
            style={[
              styles.emptyButton,
              { backgroundColor: colors.azulejo, borderBottomColor: colors.azulejoDeep },
            ]}
            onPress={() => {
              stopSpeaking();
              setFlipped(true);
            }}
          >
            <Text style={[styles.emptyButtonLabel, { color: colors.onAzulejo, textAlign: 'center' }]}>
              查看释义
            </Text>
          </Pressable>
        )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 10, maxWidth: 560, width: '100%', alignSelf: 'center' },
  deckRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: radii.lg,
    borderWidth: 1.5,
  },
  chipLabel: { fontFamily: fonts.bodyBold, fontSize: 13 },
  cardArea: { flex: 1 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 8 },
  emptyTitle: { fontFamily: fonts.displayBold, fontSize: 24 },
  emptySub: { fontFamily: fonts.bodyMedium, fontSize: 15, textAlign: 'center' },
  emptyButton: {
    marginTop: 16,
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: radii.lg,
    borderBottomWidth: 2,
  },
  emptyButtonLabel: { fontFamily: fonts.displayBold, fontSize: 18 },
  prompt: { textAlign: 'center', fontFamily: fonts.bodyMedium, fontSize: 15 },
});
