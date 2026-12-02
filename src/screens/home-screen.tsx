import { Link } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { ScreenContainer } from '@/components/screen-container';
import { sampleWords } from '@/data/sample-words';

export function HomeScreen() {
  return (
    <ScreenContainer>
      <Text style={styles.title}>Portuguese Word Card</Text>
      <Text style={styles.title}>葡语单词卡</Text>
      <Text style={styles.body}>欧洲葡语 (pt-PT) 闪卡学习</Text>
      <Link href="/study" style={styles.cta}>
        开始学习 · Start studying
      </Link>
      <Text style={styles.meta}>
        {sampleWords.length} sample words loaded · 已载入 {sampleWords.length} 个示例单词
      </Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: '700', textAlign: 'center' },
  body: { fontSize: 18, textAlign: 'center', color: '#333' },
  cta: {
    marginTop: 16,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#208AEF',
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  meta: { fontSize: 13, textAlign: 'center', color: '#888', marginTop: 12 },
});
