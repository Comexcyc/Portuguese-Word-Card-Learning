import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  LinearGradient,
  Path,
  Pattern,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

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

/** Soft-3D pastel de nata: flaky puff layers, golden custard, caramel spots, cute face. */
export function PastelDeNata({ size = 96, face = true }: NataProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const pastryGrad = `nata-pastry-${uid}`;
  const rimGrad = `nata-rim-${uid}`;
  const custardGrad = `nata-custard-${uid}`;
  const caramelGrad = `nata-caramel-${uid}`;
  const shineGrad = `nata-shine-${uid}`;
  const shadowGrad = `nata-shadow-${uid}`;

  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <RadialGradient id={shadowGrad} cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0%" stopColor={colors.azulejoDeep} stopOpacity={0.22} />
          <Stop offset="70%" stopColor={colors.azulejoDeep} stopOpacity={0.08} />
          <Stop offset="100%" stopColor={colors.azulejoDeep} stopOpacity={0} />
        </RadialGradient>
        <LinearGradient id={pastryGrad} x1="18%" y1="20%" x2="82%" y2="95%">
          <Stop offset="0%" stopColor="#FFE2A8" />
          <Stop offset="38%" stopColor="#F4C472" />
          <Stop offset="72%" stopColor="#E0A14A" />
          <Stop offset="100%" stopColor="#C98438" />
        </LinearGradient>
        <LinearGradient id={rimGrad} x1="10%" y1="0%" x2="90%" y2="100%">
          <Stop offset="0%" stopColor="#FFF0D0" />
          <Stop offset="45%" stopColor="#F7D08A" />
          <Stop offset="100%" stopColor="#D9A04E" />
        </LinearGradient>
        <RadialGradient id={custardGrad} cx="42%" cy="38%" rx="58%" ry="62%">
          <Stop offset="0%" stopColor="#FFF6D2" />
          <Stop offset="35%" stopColor={colors.custard} />
          <Stop offset="72%" stopColor="#F0B84A" />
          <Stop offset="100%" stopColor="#E09A2E" />
        </RadialGradient>
        <RadialGradient id={caramelGrad} cx="40%" cy="35%" rx="55%" ry="55%">
          <Stop offset="0%" stopColor="#8B4518" stopOpacity={0.95} />
          <Stop offset="45%" stopColor={colors.caramel} stopOpacity={0.88} />
          <Stop offset="100%" stopColor={colors.caramel} stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id={shineGrad} cx="35%" cy="30%" rx="50%" ry="45%">
          <Stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.55} />
          <Stop offset="55%" stopColor="#FFFFFF" stopOpacity={0.12} />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
        </RadialGradient>
      </Defs>

      {/* Soft ground shadow */}
      <Ellipse cx="50" cy="93" rx="32" ry="5.5" fill={`url(#${shadowGrad})`} />

      {/* Pastry cup body — warm 3D fill */}
      <Path d="M13 47 L22.5 86.5 Q50 97 77.5 86.5 L87 47 Z" fill={`url(#${pastryGrad})`} />
      {/* Inner shade for cup depth */}
      <Path
        d="M22 52 L28 84 Q50 92 72 84 L78 52 Z"
        fill="#B8742E"
        fillOpacity={0.18}
      />
      {/* Outer stroke */}
      <Path
        d="M13 47 L22.5 86.5 Q50 97 77.5 86.5 L87 47 Z"
        fill="none"
        stroke="#C98438"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Flaky vertical puff ridges (lighter + darker pairs) */}
      <Path
        d="M28 50 L31.5 87 M36.5 52 L38.5 90 M45 53 L46 92.5 M54 53 L54 92.5 M62.5 52 L61.5 90 M71 50 L68.5 87"
        stroke="#FFF1C8"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeOpacity={0.55}
        fill="none"
      />
      <Path
        d="M31 51 L34 88 M40 53 L41.5 91 M50 54 L50 93 M59 53 L57.5 91 M68 51 L65.5 88"
        stroke="#C98438"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity={0.55}
        fill="none"
      />
      {/* Subtle horizontal flake bands */}
      <Path
        d="M18 58 Q50 64 82 58 M20 70 Q50 76 80 70 M24 80 Q50 86 76 80"
        stroke="#FFF1C8"
        strokeWidth="1.1"
        strokeOpacity={0.35}
        fill="none"
      />

      {/* Fluted rim — stacked ellipses suggest laminated puff pastry */}
      <Ellipse cx="50" cy="48" rx="42" ry="17.5" fill="#D9A04E" />
      <Ellipse cx="50" cy="46.5" rx="41" ry="16.5" fill={`url(#${rimGrad})`} />
      <Ellipse
        cx="50"
        cy="45.5"
        rx="38.5"
        ry="14.5"
        fill="none"
        stroke="#FFF6DE"
        strokeWidth="1.6"
        strokeOpacity={0.65}
      />
      <Ellipse
        cx="50"
        cy="47.5"
        rx="39"
        ry="15"
        fill="none"
        stroke="#C98438"
        strokeWidth="1.2"
        strokeOpacity={0.45}
      />

      {/* Custard bowl */}
      <Ellipse cx="50" cy="45" rx="33.5" ry="13" fill={`url(#${custardGrad})`} />
      {/* Soft rim shadow under custard edge */}
      <Ellipse cx="50" cy="50.5" rx="28" ry="4.2" fill="#C98438" fillOpacity={0.18} />
      {/* Specular gloss */}
      <Ellipse cx="40" cy="40" rx="14" ry="5.5" fill={`url(#${shineGrad})`} />

      {/* Caramelized burnt patches — layered soft blobs */}
      <Ellipse cx="36" cy="39.5" rx="7.5" ry="3.4" fill={`url(#${caramelGrad})`} />
      <Ellipse cx="37.5" cy="39" rx="3.2" ry="1.4" fill="#5C2E12" fillOpacity={0.55} />
      <Ellipse cx="67" cy="41.5" rx="8.5" ry="3.8" fill={`url(#${caramelGrad})`} />
      <Ellipse cx="68.5" cy="41" rx="3.6" ry="1.5" fill="#6B3514" fillOpacity={0.5} />
      <Ellipse cx="54" cy="49.5" rx="5.5" ry="2.2" fill={`url(#${caramelGrad})`} fillOpacity={0.85} />
      <Ellipse cx="46" cy="42" rx="3.2" ry="1.3" fill={colors.caramel} fillOpacity={0.45} />
      <Ellipse cx="58" cy="38.5" rx="2.6" ry="1.1" fill="#8B4518" fillOpacity={0.4} />
      {/* Tiny toasted flecks */}
      <Circle cx="42" cy="48" r="1.1" fill="#8B4518" fillOpacity={0.35} />
      <Circle cx="62" cy="47" r="0.9" fill="#6B3514" fillOpacity={0.4} />
      <Circle cx="50" cy="39" r="0.85" fill={colors.caramel} fillOpacity={0.5} />

      {face ? (
        <G>
          {/* Soft eye whites for depth */}
          <Circle cx="41" cy="46.8" r="3.1" fill="#FFF8E8" fillOpacity={0.55} />
          <Circle cx="59" cy="46.8" r="3.1" fill="#FFF8E8" fillOpacity={0.55} />
          <Circle cx="41" cy="47" r="2.35" fill={colors.ink} />
          <Circle cx="59" cy="47" r="2.35" fill={colors.ink} />
          <Circle cx="41.7" cy="46.2" r="0.75" fill="#fff" />
          <Circle cx="59.7" cy="46.2" r="0.75" fill="#fff" />
          <Ellipse cx="33.5" cy="51.5" rx="3.6" ry="2.1" fill={colors.coral} fillOpacity={0.48} />
          <Ellipse cx="66.5" cy="51.5" rx="3.6" ry="2.1" fill={colors.coral} fillOpacity={0.48} />
          <Path
            d="M45.5 50.5 Q50 55.2 54.5 50.5"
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
