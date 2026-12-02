import { Stack } from 'expo-router';

import { StudyScreen } from '@/screens/study-screen';

export default function StudyRoute() {
  return (
    <>
      <Stack.Screen options={{ title: '学习 · Study' }} />
      <StudyScreen />
    </>
  );
}
