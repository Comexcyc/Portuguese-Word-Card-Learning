import { memo } from 'react';
import { SvgXml } from 'react-native-svg';

import palettes from '@/data/pictogram-colors.json';
import drawings from '@/data/pictograms.json';
import { useTheme } from '@/theme-context';

// Unicode is only a lookup key. No native font or network dependency.
// For the adapted vocabulary illustrations see PICTOGRAMS.md.
const shapes: Record<string, string> = drawings;

export const Pictogram = memo(function Pictogram({ name, size }: { name: string; size: number }) {
  const { scheme } = useTheme();
  const palette = palettes[scheme];
  const body = (shapes[name] ?? shapes['🧩']).replace(
    /@([A-Z])/g,
    (_, key: keyof typeof palette) => palette[key],
  );
  return (
    <SvgXml xml={`<svg viewBox="0 0 36 36">${body}</svg>`} width={size} height={size} accessible={false} />
  );
});
