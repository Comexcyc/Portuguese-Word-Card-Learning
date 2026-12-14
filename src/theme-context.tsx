import * as SystemUI from 'expo-system-ui';
import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import {
  type ColorSchemeName,
  type GradeTones,
  type ThemeColors,
  gradePalettes,
  makeShadow,
  palettes,
} from '@/theme';

type ThemeValue = {
  scheme: ColorSchemeName;
  colors: ThemeColors;
  grades: GradeTones;
  shadow: ReturnType<typeof makeShadow>;
};

const ThemeContext = createContext<ThemeValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const scheme: ColorSchemeName = system === 'dark' ? 'dark' : 'light';
  const colors = palettes[scheme];
  const grades = gradePalettes[scheme];
  const shadow = useMemo(() => makeShadow(colors.azulejoDeep), [colors.azulejoDeep]);

  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(colors.paper);
  }, [colors.paper]);

  const value = useMemo<ThemeValue>(
    () => ({ scheme, colors, grades, shadow }),
    [scheme, colors, grades, shadow],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const theme = useContext(ThemeContext);
  if (!theme) throw new Error('useTheme requires ThemeProvider');
  return theme;
}
