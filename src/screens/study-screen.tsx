import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { TilePattern } from '@/components/art';
import { FlashCard } from '@/components/flash-card';
import { GradeButtons } from '@/components/grade-buttons';
import { ProgressTrack } from '@/components/progress-track';
import { ScreenContainer } from '@/components/screen-container';
import { words } from '@/data/words';
import { stopSpeaking } from '@/lib/speech';
import { createSession, gradeCurrent, isComplete, pickSessionWords } from '@/lib/study-session';
import { SummaryView } from '@/screens/summary-view';
import { colors, fonts } from '@/theme';
import type { Grade } from '@/types/word';

export function StudyScreen() {
  const router = useRouter();
  const [session, setSession] = useState(() => createSession(pickSessionWords(words)));
  const [flipped, setFlipped] = useState(false);

  useEffect(() => stopSpeaking, []);

  const onGrade = useCallback((grade: Grade) => {
    stopSpeaking();
    setFlipped(false);
    setSession((s) => gradeCurrent(s, grade));
  }, []);

  const restart = useCallback(() => {
    setFlipped(false);
    setSession(createSession(pickSessionWords(words)));
  }, []);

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

  return (
    <ScreenContainer edges={['bottom', 'left', 'right']}>
      <TileStrip />
      <View style={styles.container}>
        <ProgressTrack done={done} total={session.total} />

        <View style={styles.cardArea}>
          <FlashCard
            key={`${word.id}-${session.step}`}
            word={word}
            flipped={flipped}
            onToggle={() => setFlipped((f) => !f)}
          />
        </View>

        <Text style={styles.prompt}>{flipped ? '你认识这个词吗？' : '先回想，再翻面核对'}</Text>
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
  cardArea: { flex: 1 },
  prompt: { textAlign: 'center', fontFamily: fonts.bodyMedium, fontSize: 15, color: colors.inkSoft },
});
