/** Design tokens: azulejo cobalt + tile white, pastel de nata custard, sardine / shrimp coral, sea teal. */
export const colors = {
  azulejo: '#1D4F9C',
  azulejoDeep: '#123A7A',
  azulejoSoft: '#DCE8F7',
  azulejoMist: '#EEF4FB',
  tile: '#FFFFFF',
  paper: '#F6F9FD',
  ink: '#10264A',
  inkSoft: '#4B6288',
  inkFaint: '#8A9DBA',
  line: '#C9D8EE',
  custard: '#FFD36B',
  custardSoft: '#FFF1C9',
  caramel: '#C8742A',
  coral: '#F0674F',
  coralSoft: '#FFE3DC',
  sea: '#17A08C',
  seaSoft: '#D9F3EE',
} as const;

export const fonts = {
  display: 'Fredoka_600SemiBold',
  displayBold: 'Fredoka_700Bold',
  displayMedium: 'Fredoka_500Medium',
  body: 'Nunito_400Regular',
  bodyMedium: 'Nunito_600SemiBold',
  bodyBold: 'Nunito_800ExtraBold',
  bodyItalic: 'Nunito_400Regular_Italic',
} as const;

export const radii = { sm: 12, md: 18, lg: 26, xl: 32 } as const;

export const shadow = {
  shadowColor: colors.azulejoDeep,
  shadowOpacity: 0.12,
  shadowRadius: 14,
  shadowOffset: { width: 0, height: 6 },
  elevation: 4,
} as const;
