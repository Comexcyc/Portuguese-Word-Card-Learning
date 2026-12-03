import { Stack, useLocalSearchParams } from 'expo-router';

import { getDeck } from '@/lib/decks';
import { StudyScreen } from '@/screens/study-screen';

export default function StudyRoute() {
  const { deck: deckParam } = useLocalSearchParams<{ deck?: string }>();
  const deck = getDeck(deckParam);

  return (
    <>
      <Stack.Screen options={{ title: `${deck.emoji} ${deck.zh}`, headerBackTitle: '首页' }} />
      <StudyScreen key={deck.id} />
    </>
  );
}
