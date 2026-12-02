import { Stack } from 'expo-router';

import { StudyScreen } from '@/screens/study-screen';

export default function StudyRoute() {
  return (
    <>
      <Stack.Screen options={{ title: 'Estudar · 学习', headerBackTitle: '首页' }} />
      <StudyScreen />
    </>
  );
}
