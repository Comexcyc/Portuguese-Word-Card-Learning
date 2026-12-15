import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';

import { Pictogram } from '@/components/pictogram';
import { ProgressTrack } from '@/components/progress-track';
import { ScreenContainer } from '@/components/screen-container';
import { words } from '@/data/words';
import {
  type MatchSession,
  clearWrongFlash,
  createMatchSession,
  isMatchComplete,
  matchedCount,
  missedCount,
  tapMatchTile,
} from '@/lib/match-session';
import { loadProgress, recordGrade } from '@/lib/progress-store';
import { countDue, pickReviewWords, type ProgressMap } from '@/lib/study-session';
import { frontText } from '@/lib/word-display';
import { SummaryView } from '@/screens/summary-view';
import { fonts, radii } from '@/theme';
import { useTheme } from '@/theme-context';
import type { Progress, Word } from '@/types/word';

function softHaptic() {
  void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft).catch(() => {});
}

function lightHaptic() {
  void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
}

type TileProps = {
  label: string;
  selected: boolean;
  wrong: boolean;
  onPress: () => void;
};

function MatchTile({ label, selected, wrong, onPress }: TileProps) {
  const { colors, shadow } = useTheme();
  const bg = wrong ? colors.coralSoft : selected ? colors.azulejoSoft : colors.tile;
  const border = wrong ? colors.coral : selected ? colors.azulejo : colors.line;
  const ink = wrong ? colors.coral : colors.ink;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.tile,
        shadow,
        {
          backgroundColor: bg,
          borderColor: border,
          opacity: pressed ? 0.88 : 1,
        },
      ]}
    >
      <Text
        style={[styles.tileLabel, { color: ink }]}
        numberOfLines={3}
        adjustsFontSizeToFit
        minimumFontScale={0.7}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function MatchReviewScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<MatchSession | undefined>();
  const progress = useRef<Map<string, Progress>>(new Map());
  const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startRound = useCallback((map: ProgressMap) => {
    const pool = pickReviewWords(words, map);
    setSession(createMatchSession(pool));
    setReady(true);
  }, []);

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
      if (flashTimer.current) clearTimeout(flashTimer.current);
    };
  }, [startRound]);

  const onTap = useCallback(
    (side: 'pt' | 'zh', id: string) => {
      if (!session || isMatchComplete(session)) return;
      const attempt = tapMatchTile(session, side, id);
      if (attempt.kind === 'correct') {
        lightHaptic();
        const next = recordGrade(progress.current.get(attempt.word.id), attempt.word.id, attempt.grade);
        progress.current.set(attempt.word.id, next);
        setSession(attempt.session);
        return;
      }
      if (attempt.kind === 'wrong') {
        softHaptic();
        setSession(attempt.session);
        if (flashTimer.current) clearTimeout(flashTimer.current);
        flashTimer.current = setTimeout(() => {
          setSession((cur) => (cur ? clearWrongFlash(cur) : cur));
        }, 420);
        return;
      }
      setSession(attempt.session);
    },
    [session],
  );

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

  if (session.pool.length === 0) {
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

  if (isMatchComplete(session)) {
    const remainingDue = countDue(words, progress.current, Date.now());
    return (
      <SummaryView
        mode="review"
        total={session.pool.length}
        missed={missedCount(session)}
        remainingDue={remainingDue}
        onRestart={restart}
        onHome={() => router.back()}
        onLearnNew={() => router.replace({ pathname: '/study', params: { mode: 'fresh' } })}
      />
    );
  }

  const batch = session.batch;
  const done = matchedCount(session);
  const flash = session.wrongFlash;
  const wordById = new Map<string, Word>((batch?.words ?? []).map((w) => [w.id, w]));

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      <View style={styles.container}>
        <ProgressTrack done={done} total={session.pool.length} />
        <Text style={[styles.prompt, { color: colors.inkSoft }]}>
          点选配对 · Toca para emparelhar
        </Text>
        <Text style={[styles.hint, { color: colors.inkFaint }]}>
          葡语 ↔ 中文 · Match PT to ZH
        </Text>

        {batch ? (
          <View key={session.step} style={styles.board}>
            <View style={styles.column}>
              <Text style={[styles.colLabel, { color: colors.azulejoDeep }]}>Português</Text>
              {batch.ptOrder.map((id) => {
                const word = wordById.get(id);
                if (!word) return null;
                return (
                  <MatchTile
                    key={`pt-${id}`}
                    label={frontText(word)}
                    selected={session.selected?.side === 'pt' && session.selected.id === id}
                    wrong={flash?.a === id || flash?.b === id}
                    onPress={() => onTap('pt', id)}
                  />
                );
              })}
            </View>
            <View style={styles.column}>
              <Text style={[styles.colLabel, { color: colors.azulejoDeep }]}>中文</Text>
              {batch.zhOrder.map((id) => {
                const word = wordById.get(id);
                if (!word) return null;
                return (
                  <MatchTile
                    key={`zh-${id}`}
                    label={word.meaningZh}
                    selected={session.selected?.side === 'zh' && session.selected.id === id}
                    wrong={flash?.a === id || flash?.b === id}
                    onPress={() => onTap('zh', id)}
                  />
                );
              })}
            </View>
          </View>
        ) : null}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 8, maxWidth: 560, width: '100%', alignSelf: 'center' },
  prompt: { textAlign: 'center', fontFamily: fonts.bodyMedium, fontSize: 15 },
  hint: { textAlign: 'center', fontFamily: fonts.bodyMedium, fontSize: 12, marginBottom: 4 },
  board: { flex: 1, flexDirection: 'row', gap: 10 },
  column: { flex: 1, gap: 8 },
  colLabel: { fontFamily: fonts.displayBold, fontSize: 14, textAlign: 'center', marginBottom: 2 },
  tile: {
    minHeight: 64,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: radii.md,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tileLabel: {
    fontFamily: fonts.display,
    fontSize: 17,
    textAlign: 'center',
    lineHeight: 22,
  },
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
});
