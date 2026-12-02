import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FlashCard } from '@/components/flash-card';
import { GradeButtons } from '@/components/grade-buttons';
import { words } from '@/data/words';
import { stopSpeaking } from '@/lib/speech';
import { createSession, gradeCurrent, isComplete, pickSessionWords } from '@/lib/study-session';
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
      <SafeAreaView style={styles.safe}>
        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>本轮完成 🎉</Text>
          <Text style={styles.summaryBody}>Session complete</Text>
          <Text style={styles.summaryBody}>
            共 {session.total} 词 · 其中 {session.missedIds.length} 词曾标为不认识
          </Text>
          <Pressable style={styles.primary} onPress={restart}>
            <Text style={styles.primaryLabel}>再来一组 · Again</Text>
          </Pressable>
          <Pressable style={styles.secondary} onPress={() => router.back()}>
            <Text style={styles.secondaryLabel}>返回首页 · Home</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const word = session.queue[0];
  const done = session.knownCount;

  return (
    <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
      <View style={styles.container}>
        <View style={styles.progressRow}>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${(done / session.total) * 100}%` }]} />
          </View>
          <Text style={styles.progressText}>
            {done} / {session.total}
          </Text>
        </View>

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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, padding: 20, gap: 16 },
  progressRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  track: { flex: 1, height: 8, borderRadius: 4, backgroundColor: '#E4E7EB', overflow: 'hidden' },
  fill: { height: '100%', backgroundColor: '#208AEF' },
  progressText: { fontSize: 14, color: '#52606D', fontVariant: ['tabular-nums'] },
  cardArea: { flex: 1 },
  prompt: { textAlign: 'center', fontSize: 15, color: '#52606D' },
  summary: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  summaryTitle: { fontSize: 32, fontWeight: '700' },
  summaryBody: { fontSize: 18, color: '#333', textAlign: 'center' },
  primary: {
    marginTop: 16,
    alignSelf: 'stretch',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    backgroundColor: '#208AEF',
  },
  primaryLabel: { color: '#fff', fontSize: 18, fontWeight: '700' },
  secondary: { alignSelf: 'stretch', paddingVertical: 14, alignItems: 'center' },
  secondaryLabel: { color: '#208AEF', fontSize: 16, fontWeight: '600' },
});
