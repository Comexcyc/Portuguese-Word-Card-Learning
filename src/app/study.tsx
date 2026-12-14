import { Stack, useLocalSearchParams } from 'expo-router';

import { Text, View } from 'react-native';
import { Pictogram } from '@/components/pictogram';
import { getDeck } from '@/lib/decks';
import { StudyScreen } from '@/screens/study-screen';

export default function StudyRoute() {
  const { deck: deckParam } = useLocalSearchParams<{ deck?: string }>();
  const deck = getDeck(deckParam);

  return (
    <>
      <Stack.Screen
        options={{
          title: deck.zh,
          headerBackTitle: '首页',
          headerTitle: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View style={{ backgroundColor: '#fff8e6', borderRadius: 14, padding: 3 }}>
                <Pictogram name={deck.emoji} size={22} />
              </View>
              <Text style={{ color: '#fff', fontSize: 18, fontWeight: '600' }}>{deck.zh}</Text>
            </View>
          ),
        }}
      />
      <StudyScreen key={deck.id} />
    </>
  );
}
