import { Fredoka_500Medium, Fredoka_600SemiBold, Fredoka_700Bold } from '@expo-google-fonts/fredoka';
import {
  Nunito_400Regular,
  Nunito_400Regular_Italic,
  Nunito_600SemiBold,
  Nunito_800ExtraBold,
  useFonts,
} from '@expo-google-fonts/nunito';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, type ReactNode } from 'react';

import { SpeechRateProvider } from '@/components/speech-rate';
import { ThemeProvider, useTheme } from '@/theme-context';
import { fonts } from '@/theme';

SplashScreen.preventAutoHideAsync();

function ThemedChrome({ children }: { children: ReactNode }) {
  const { colors } = useTheme();
  return (
    <>
      <StatusBar style={colors.statusBarStyle} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.azulejo },
          headerTintColor: colors.onAzulejo,
          headerTitleStyle: { fontFamily: fonts.display, fontSize: 20, color: colors.onAzulejo },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.paper },
        }}
      >
        {children}
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Fredoka_500Medium,
    Fredoka_600SemiBold,
    Fredoka_700Bold,
    Nunito_400Regular,
    Nunito_400Regular_Italic,
    Nunito_600SemiBold,
    Nunito_800ExtraBold,
  });
  const ready = loaded || error != null;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    <ThemeProvider>
      <SpeechRateProvider>
        <ThemedChrome>
          <Stack.Screen name="index" options={{ headerShown: false }} />
        </ThemedChrome>
      </SpeechRateProvider>
    </ThemeProvider>
  );
}
