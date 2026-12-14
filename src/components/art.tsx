import { useId } from 'react';
import { Image, StyleSheet, View, type ImageStyle, type StyleProp } from 'react-native';
import Svg, { Circle, Defs, Path, Pattern, Rect } from 'react-native-svg';

import { colors } from '@/theme';

/** In-app mascot: tart + napkin cutout (transparent; no icon frame / azulejo border). */
const NATA_MASCOT = require('../../assets/images/nata-mascot.png');
/** Soft sticker illustrations for Lisbon cultural accents. */
const LISBON_TRAM = require('../../assets/images/lisbon-tram.png');
const BELEM_TOWER = require('../../assets/images/belem-tower.png');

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

type NataProps = {
  size?: number;
  /** Kept for call-site compat; logo artwork always includes the face. */
  face?: boolean;
};

/**
 * Pastel de nata mascot — logo tart cutout (transparent PNG, no full-icon frame).
 */
export function PastelDeNata({ size = 96 }: NataProps) {
  return (
    <Image
      source={NATA_MASCOT}
      accessibilityIgnoresInvertColors
      resizeMode="contain"
      style={{ width: size, height: size, backgroundColor: 'transparent' }}
    />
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

type MotifProps = {
  size?: number;
  /** Opacity for soft background ornaments (default fully opaque). */
  opacity?: number;
  style?: StyleProp<ImageStyle>;
};

/** Classic Lisbon yellow Remodelado tram (eléctrico) sticker. */
export function LisboaTram({ size = 72, opacity = 1, style }: MotifProps) {
  const height = Math.round(size * 0.75);
  return (
    <Image
      source={LISBON_TRAM}
      accessibilityIgnoresInvertColors
      accessibilityLabel="Eléctrico de Lisboa"
      resizeMode="contain"
      style={[{ width: size, height, opacity }, style]}
    />
  );
}

/** Torre de Belém sticker — warm limestone with azulejo bands. */
export function TorreBelem({ size = 64, opacity = 1, style }: MotifProps) {
  const height = Math.round(size * 1.24);
  return (
    <Image
      source={BELEM_TOWER}
      accessibilityIgnoresInvertColors
      accessibilityLabel="Torre de Belém"
      resizeMode="contain"
      style={[{ width: size, height, opacity }, style]}
    />
  );
}

/**
 * Soft azulejo corner flourish (SVG) — cobalt scroll on white, for hero corners.
 * `corner` rotates the motif into place; default is top-left.
 */
export function AzulejoCorner({
  size = 36,
  color = colors.azulejo,
  corner = 'tl',
  opacity = 0.88,
}: {
  size?: number;
  color?: string;
  corner?: 'tl' | 'tr' | 'bl' | 'br';
  opacity?: number;
}) {
  const rotate =
    corner === 'tr' ? '90deg' : corner === 'br' ? '180deg' : corner === 'bl' ? '270deg' : '0deg';
  return (
    <View style={{ width: size, height: size, opacity, transform: [{ rotate }] }}>
      <Svg width={size} height={size} viewBox="0 0 48 48">
        <Path d="M0 9 A9 9 0 0 0 9 0 L0 0 Z" fill={color} fillOpacity={0.85} />
        <Path
          d="M2 22 C2 14 8 6 18 4 C12 10 10 16 12 22 C8 20 4 20 2 22 Z"
          fill={color}
          fillOpacity={0.55}
        />
        <Path
          d="M22 2 C14 2 6 8 4 18 C10 12 16 10 22 12 C20 8 20 4 22 2 Z"
          fill={color}
          fillOpacity={0.55}
        />
        <Circle cx="11" cy="11" r="3.2" fill={color} fillOpacity={0.75} />
        <Circle cx="11" cy="11" r="1.3" fill={colors.tile} fillOpacity={0.9} />
        <Circle cx="20" cy="6" r="1.4" fill={color} fillOpacity={0.45} />
        <Circle cx="6" cy="20" r="1.4" fill={color} fillOpacity={0.45} />
      </Svg>
    </View>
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
