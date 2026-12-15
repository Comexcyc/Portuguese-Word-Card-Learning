import { Stack, useLocalSearchParams } from 'expo-router';

import { Text, View } from 'react-native';
import { Pictogram } from '@/components/pictogram';
import { getDeck } from '@/lib/decks';
import { MatchReviewScreen } from '@/screens/match-review-screen';
import { StudyScreen } from '@/screens/study-screen';

export default function StudyRoute() {
  const { deck: deckParam, mode: modeParam } = useLocalSearchParams<{ deck?: string; mode?: string }>();
  const reviewMode = modeParam === 'review';
  const matchMode = modeParam === 'match';
  const freshMode = modeParam === 'fresh';
  const deck = getDeck(deckParam);
  const title = matchMode ? '配对复习' : reviewMode ? '今日复习' : freshMode ? '学新词' : deck.zh;
  const emoji = matchMode || reviewMode || (freshMode && !deckParam) ? '🐟' : deck.emoji;
  const screenKey = matchMode ? 'match' : reviewMode ? 'review' : freshMode ? `fresh-${deck.id}` : deck.id;

  return (
    <>
      <Stack.Screen
        options={{
          title,
          headerBackTitle: '首页',
          headerTitle: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View style={{ backgroundColor: '#fff8e6', borderRadius: 14, padding: 3 }}>
                <Pictogram name={emoji} size={22} />
              </View>
              <Text style={{ color: '#fff', fontSize: 18, fontWeight: '600' }}>{title}</Text>
            </View>
          ),
        }}
      />
      {matchMode ? <MatchReviewScreen key={screenKey} /> : <StudyScreen key={screenKey} />}
    </>
  );
}
