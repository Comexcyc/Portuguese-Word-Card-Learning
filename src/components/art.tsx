import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, Path, Pattern, Rect } from 'react-native-svg';

import { colors } from '@/theme';

type TileProps = {
  width: number;
  height: number;
  /** Edge length of one azulejo tile in px. */
  size?: number;
  color?: string;
  background?: string;
};

/** Repeating azulejo tile: cobalt rosette, petals and corner quarter-circles on white. */
export function TilePattern({
  width,
  height,
  size = 44,
  color = colors.azulejo,
  background = colors.tile,
}: TileProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}>
      <Svg width={width} height={height}>
        <Defs>
          <Pattern id={id} width={size} height={size} viewBox="0 0 48 48" patternUnits="userSpaceOnUse">
            <Rect width="48" height="48" fill={background} />
            <Rect
              x="0.75"
              y="0.75"
              width="46.5"
              height="46.5"
              fill="none"
              stroke={color}
              strokeOpacity={0.35}
              strokeWidth="1.5"
            />
            <Path d="M24 7 L41 24 L24 41 L7 24 Z" fill="none" stroke={color} strokeWidth="1.8" />
            <Circle cx="24" cy="24" r="5" fill={color} />
            <Circle cx="24" cy="13" r="3.4" fill={color} fillOpacity={0.55} />
            <Circle cx="35" cy="24" r="3.4" fill={color} fillOpacity={0.55} />
            <Circle cx="24" cy="35" r="3.4" fill={color} fillOpacity={0.55} />
            <Circle cx="13" cy="24" r="3.4" fill={color} fillOpacity={0.55} />
            <Path d="M0 9 A9 9 0 0 0 9 0 L0 0 Z" fill={color} fillOpacity={0.8} />
            <Path d="M48 9 A9 9 0 0 1 39 0 L48 0 Z" fill={color} fillOpacity={0.8} />
            <Path d="M0 39 A9 9 0 0 1 9 48 L0 48 Z" fill={color} fillOpacity={0.8} />
            <Path d="M48 39 A9 9 0 0 0 39 48 L48 48 Z" fill={color} fillOpacity={0.8} />
          </Pattern>
        </Defs>
        <Rect width={width} height={height} fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

type NataProps = { size?: number; face?: boolean };

/** Pastel de nata: fluted pastry cup, custard top with burnt caramel spots. */
export function PastelDeNata({ size = 96, face = true }: NataProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Ellipse cx="50" cy="92" rx="30" ry="4" fill={colors.azulejoDeep} fillOpacity={0.12} />
      <Path d="M12 46 L22 86 Q50 96 78 86 L88 46 Z" fill="#F0BE6F" />
      <Path
        d="M12 46 L22 86 Q50 96 78 86 L88 46 Z"
        fill="none"
        stroke="#D99A45"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <Path
        d="M30 52 L33 88 M42 54 L43 92 M58 54 L57 92 M70 52 L67 88"
        stroke="#D99A45"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <Ellipse cx="50" cy="46" rx="41" ry="17" fill="#F7D08A" stroke="#D99A45" strokeWidth="2.5" />
      <Ellipse cx="50" cy="45" rx="33" ry="12.5" fill={colors.custard} />
      <Ellipse cx="38" cy="40" rx="6" ry="2.4" fill={colors.caramel} fillOpacity={0.85} />
      <Ellipse cx="66" cy="42" rx="7" ry="2.6" fill={colors.caramel} fillOpacity={0.85} />
      <Ellipse cx="55" cy="51" rx="4" ry="1.6" fill={colors.caramel} fillOpacity={0.7} />
      {face ? (
        <G>
          <Circle cx="41" cy="47" r="2.3" fill={colors.ink} />
          <Circle cx="59" cy="47" r="2.3" fill={colors.ink} />
          <Ellipse cx="34" cy="51.5" rx="3.4" ry="2" fill={colors.coral} fillOpacity={0.5} />
          <Ellipse cx="66" cy="51.5" rx="3.4" ry="2" fill={colors.coral} fillOpacity={0.5} />
          <Path
            d="M45.5 50.5 Q50 55 54.5 50.5"
            fill="none"
            stroke={colors.ink}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </G>
      ) : null}
    </Svg>
  );
}

type FishProps = { size?: number; color?: string; flip?: boolean };

/** Smiling sardinha (sardine). */
export function Sardinha({ size = 56, color = '#7FB4E8', flip = false }: FishProps) {
  return (
    <Svg
      width={size}
      height={size * 0.5}
      viewBox="0 0 100 50"
      style={flip ? { transform: [{ scaleX: -1 }] } : undefined}
    >
      <Path d="M78 25 L98 8 Q92 25 98 42 Z" fill={color} />
      <Path d="M14 25 Q30 4 56 6 Q82 8 82 25 Q82 42 56 44 Q30 46 14 25 Z" fill={color} />
      <Path d="M20 28 Q40 40 76 31 Q70 42 56 44 Q32 46 20 28 Z" fill="#EAF3FC" />
      <Path
        d="M44 12 Q50 25 44 38 M58 10 Q64 25 58 40"
        stroke={colors.azulejo}
        strokeOpacity={0.35}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      <Circle cx="28" cy="22" r="3.4" fill={colors.ink} />
      <Circle cx="29.2" cy="20.8" r="1.1" fill="#fff" />
      <Path d="M17 29 Q22 33 27 29" fill="none" stroke={colors.ink} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

/** Soft starfish. */
export function Estrela({ size = 28, color = colors.coral }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Path
        d="M50 8 Q56 34 62 38 Q80 36 94 40 Q74 54 72 62 Q78 80 80 94 Q60 80 50 78 Q40 80 20 94 Q22 80 28 62 Q26 54 6 40 Q20 36 38 38 Q44 34 50 8 Z"
        fill={color}
        stroke={color}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <Circle cx="50" cy="52" r="3" fill="#fff" fillOpacity={0.7} />
      <Circle cx="38" cy="44" r="2" fill="#fff" fillOpacity={0.6} />
      <Circle cx="62" cy="44" r="2" fill="#fff" fillOpacity={0.6} />
    </Svg>
  );
}

/** Gentle ocean wave used as a section edge; `color` is the fill beneath the wave line. */
export function Wave({
  width,
  height = 22,
  color = colors.paper,
}: {
  width: number;
  height?: number;
  color?: string;
}) {
  const crest = height * 0.15;
  const step = 60;
  const count = Math.ceil(width / step) + 1;
  let d = `M0 ${height} L0 ${height / 2}`;
  for (let i = 0; i < count; i++) {
    const x = i * step;
    d += ` Q${x + step / 4} ${crest} ${x + step / 2} ${height / 2} T${x + step} ${height / 2}`;
  }
  d += ` L${count * step} ${height} Z`;
  return (
    <Svg width={width} height={height} pointerEvents="none">
      <Path d={d} fill={color} />
    </Svg>
  );
}
