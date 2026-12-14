import { Stack, useLocalSearchParams } from 'expo-router';

import { words } from '@/data/words';
import { frontText } from '@/lib/word-display';
import { VariantsScreen } from '@/screens/variants-screen';

export default function VariantsRoute() {
  const { wordId } = useLocalSearchParams<{ wordId?: string }>();
  const word = words.find((w) => w.id === wordId);
  const title = word ? `变体 · ${frontText(word)}` : '变体 · Formas';

  return (
    <>
      <Stack.Screen options={{ title, headerBackTitle: '卡片' }} />
      <VariantsScreen />
    </>
  );
}
