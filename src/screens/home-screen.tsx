import { StyleSheet, Text } from 'react-native';

import { ScreenContainer } from '@/components/screen-container';
import { sampleWords } from '@/data/sample-words';

export function HomeScreen() {
  return (
    <ScreenContainer>
      <Text style={styles.title}>Portuguese Word Card</Text>
      <Text style={styles.title}>葡语单词卡</Text>
      <Text style={styles.body}>学习功能即将上线</Text>
      <Text style={styles.body}>Study is coming next.</Text>
      <Text style={styles.meta}>
        {sampleWords.length} sample words loaded · 已载入 {sampleWords.length} 个示例单词
      </Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 28, fontWeight: '700', textAlign: 'center' },
  body: { fontSize: 18, textAlign: 'center', color: '#333' },
  meta: { fontSize: 13, textAlign: 'center', color: '#888', marginTop: 12 },
});
