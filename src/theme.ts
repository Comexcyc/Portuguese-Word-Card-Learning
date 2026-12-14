/** Design tokens: azulejo cobalt + tile, pastel de nata custard, sardine coral, sea teal. */

export type ColorSchemeName = 'light' | 'dark';

export type ThemeColors = {
  azulejo: string;
  azulejoDeep: string;
  azulejoSoft: string;
  azulejoMist: string;
  tile: string;
  paper: string;
  ink: string;
  inkSoft: string;
  inkFaint: string;
  line: string;
  custard: string;
  custardSoft: string;
  caramel: string;
  coral: string;
  coralSoft: string;
  sea: string;
  seaSoft: string;
  /** Solid light text / icons on azulejo buttons. */
  onAzulejo: string;
  /** Hero wash behind cultural art on home / summary. */
  heroWash: string;
  /** Flash-card back face (slightly cooler than tile). */
  cardBack: string;
  /** CEFR / POS tag label on custard chips. */
  tagInk: string;
  /** Soften status / nav chrome. */
  statusBarStyle: 'light' | 'dark';
};

export type GradeTone = {
  bg: string;
  border: string;
  label: string;
  sub: string;
  mark: string;
};

export type GradeTones = Record<'again' | 'hard' | 'good' | 'easy', GradeTone>;

const lightColors: ThemeColors = {
  azulejo: '#1D4F9C',
  azulejoDeep: '#123A7A',
  azulejoSoft: '#DCE8F7',
  azulejoMist: '#EEF4FB',
  tile: '#FFFFFF',
  paper: '#FFFCF6',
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
  onAzulejo: '#FFFFFF',
  heroWash: '#E2EFFD',
  cardBack: '#F6FAFF',
  tagInk: '#895113',
  statusBarStyle: 'light',
};

/** Deepened pastels — readable on OLED-ish navy, not pure black. */
const darkColors: ThemeColors = {
  /** Solid chrome / CTAs stay deep cobalt for white labels. */
  azulejo: '#2E6BC4',
  /** Titles / emphasis on dark paper. */
  azulejoDeep: '#C5D8F5',
  azulejoSoft: '#243552',
  azulejoMist: '#1C2A42',
  tile: '#1A2740',
  paper: '#121A2B',
  ink: '#E8EEF8',
  inkSoft: '#A8B8D4',
  inkFaint: '#7A8EAE',
  line: '#314867',
  custard: '#E8B84A',
  custardSoft: '#3A3220',
  caramel: '#E09A55',
  coral: '#F08A76',
  coralSoft: '#3A2826',
  sea: '#3CB8A4',
  seaSoft: '#1E3A36',
  onAzulejo: '#FFFFFF',
  heroWash: '#1C2F4A',
  cardBack: '#162033',
  tagInk: '#F0D09A',
  statusBarStyle: 'light',
};

export const palettes = { light: lightColors, dark: darkColors } as const;

/** Light palette kept as `colors` for static SVG defaults and non-React helpers. */
export const colors = lightColors;

const lightGrades: GradeTones = {
  again: {
    bg: lightColors.coralSoft,
    border: '#F2B8AB',
    label: '#D44E3A',
    sub: '#B85A48',
    mark: '↻',
  },
  hard: {
    bg: lightColors.custardSoft,
    border: '#EFD48A',
    label: lightColors.caramel,
    sub: '#A86A2E',
    mark: '~',
  },
  good: {
    bg: lightColors.seaSoft,
    border: '#9FD9CE',
    label: '#0F8A78',
    sub: '#2A7A6C',
    mark: '✓',
  },
  easy: {
    bg: lightColors.azulejoSoft,
    border: '#B7CBE8',
    label: lightColors.azulejo,
    sub: lightColors.azulejoDeep,
    mark: '★',
  },
};

const darkGrades: GradeTones = {
  again: {
    bg: darkColors.coralSoft,
    border: '#8A4A3E',
    label: '#F2A090',
    sub: '#D48878',
    mark: '↻',
  },
  hard: {
    bg: darkColors.custardSoft,
    border: '#8A6E30',
    label: darkColors.caramel,
    sub: '#C9A070',
    mark: '~',
  },
  good: {
    bg: darkColors.seaSoft,
    border: '#2F6E62',
    label: '#5DD0BC',
    sub: '#8ABFB4',
    mark: '✓',
  },
  easy: {
    bg: darkColors.azulejoSoft,
    border: '#3A5680',
    label: '#8BB4EF',
    sub: darkColors.azulejoDeep,
    mark: '★',
  },
};

export const gradePalettes = { light: lightGrades, dark: darkGrades } as const;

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

export function makeShadow(color: string) {
  return {
    shadowColor: color,
    shadowOpacity: 0.12,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  } as const;
}

/** Light-mode shadow (static StyleSheet defaults). Prefer `makeShadow` with theme ink. */
export const shadow = makeShadow(lightColors.azulejoDeep);

function clampByte(n: number) {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function parseHex(hex: string): [number, number, number] | null {
  const m = /^#([0-9A-Fa-f]{6})$/.exec(hex);
  if (!m) return null;
  const n = Number.parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function toHex(r: number, g: number, b: number) {
  return `#${[r, g, b].map((c) => clampByte(c).toString(16).padStart(2, '0')).join('')}`;
}

/** Mix `hex` toward `toward` by `amount` (0 = keep hex, 1 = toward). */
export function mixHex(hex: string, toward: string, amount: number): string {
  const a = parseHex(hex);
  const b = parseHex(toward);
  if (!a || !b) return hex;
  const t = Math.max(0, Math.min(1, amount));
  return toHex(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
}

/**
 * Scene / deck pastel chips: keep light pastels in light mode; deepen toward navy in dark
 * so soft colour language survives without washing out the paper background.
 */
export function surfaceTint(tint: string, scheme: ColorSchemeName): string {
  if (scheme !== 'dark') return tint;
  return mixHex(tint, darkColors.paper, 0.78);
}

/** Slightly lift accent borders/text on dark so pastels stay visible. */
export function surfaceAccent(accent: string, scheme: ColorSchemeName): string {
  if (scheme !== 'dark') return accent;
  return mixHex(accent, '#FFFFFF', 0.22);
}
