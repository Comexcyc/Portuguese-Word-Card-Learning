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

/**
 * Pastel de nata mascot matched to the app logo style:
 * top-down round tart, wavy flaky crust, glossy custard, happy closed eyes.
 */
export function PastelDeNata({ size = 96, face = true }: NataProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const shadowGrad = `nata-shadow-${uid}`;
  const crustGrad = `nata-crust-${uid}`;
  const crustDeep = `nata-crust-deep-${uid}`;
  const custardGrad = `nata-custard-${uid}`;
  const shineGrad = `nata-shine-${uid}`;
  const blushGrad = `nata-blush-${uid}`;

  // Wavy outer crust silhouette (logo-like irregular puff rim).
  const crustOuter =
    'M50 7 C57 7 63 8 68 11 C72 8 79 11 83 15 C87 16 92 21 94 27 C97 30 98 37 97 43 ' +
    'C99 49 98 56 95 61 C97 67 94 74 90 78 C91 84 86 89 80 92 C76 96 69 97 63 97 ' +
    'C57 100 52 98 50 98 C46 99 40 99 35 97 C28 98 21 95 17 90 C12 88 8 82 8 76 ' +
    'C5 71 4 64 5 58 C3 52 4 45 7 40 C5 33 8 26 13 22 C14 16 20 12 26 11 ' +
    'C31 7 38 8 43 8 C46 6 48 6 50 7 Z';
  const crustMid =
    'M50 16 C56 16 61 17 65 20 C69 18 74 20 77 24 C81 26 84 31 85 36 C88 40 87 46 86 50 ' +
    'C88 55 86 60 83 64 C85 69 81 74 77 77 C73 81 67 82 62 83 C57 86 52 85 50 85 ' +
    'C46 86 41 85 37 83 C31 83 25 80 22 76 C18 73 15 67 16 63 C13 58 14 52 15 48 ' +
    'C13 43 15 38 19 35 C18 29 22 25 27 23 C32 19 38 20 42 20 C46 18 48 18 50 16 Z';
  const crustInner =
    'M50 24 C56 24 61 25 65 28 C69 26 74 29 77 33 C81 35 83 40 84 44 C87 48 86 53 85 57 ' +
    'C87 61 85 66 82 69 C83 74 80 78 76 81 C72 85 66 86 62 87 C57 90 53 89 50 89 ' +
    'C46 90 41 89 37 87 C32 87 26 84 23 80 C19 77 16 72 17 68 C14 64 14 58 15 54 ' +
    'C13 49 15 44 18 41 C17 35 21 30 26 28 C30 24 36 25 40 25 C44 23 47 23 50 24 Z';

  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <RadialGradient id={shadowGrad} cx="50%" cy="45%" rx="55%" ry="55%">
          <Stop offset="0%" stopColor="#123A7A" stopOpacity={0.2} />
          <Stop offset="65%" stopColor="#123A7A" stopOpacity={0.08} />
          <Stop offset="100%" stopColor="#123A7A" stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id={crustGrad} cx="38%" cy="32%" rx="70%" ry="70%">
          <Stop offset="0%" stopColor="#FFE7B5" />
          <Stop offset="35%" stopColor="#F0C06A" />
          <Stop offset="70%" stopColor="#D9953E" />
          <Stop offset="100%" stopColor="#B86E28" />
        </RadialGradient>
        <LinearGradient id={crustDeep} x1="20%" y1="15%" x2="85%" y2="90%">
          <Stop offset="0%" stopColor="#FFF3D4" stopOpacity={0.55} />
          <Stop offset="40%" stopColor="#E8A84A" stopOpacity={0.15} />
          <Stop offset="100%" stopColor="#8F4F1A" stopOpacity={0.35} />
        </LinearGradient>
        <RadialGradient id={custardGrad} cx="40%" cy="36%" rx="62%" ry="62%">
          <Stop offset="0%" stopColor="#FFF4C8" />
          <Stop offset="40%" stopColor="#FFD36B" />
          <Stop offset="78%" stopColor="#F0B03A" />
          <Stop offset="100%" stopColor="#E09428" />
        </RadialGradient>
        <RadialGradient id={shineGrad} cx="32%" cy="28%" rx="48%" ry="42%">
          <Stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.7} />
          <Stop offset="45%" stopColor="#FFFFFF" stopOpacity={0.18} />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id={blushGrad} cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0%" stopColor="#F0674F" stopOpacity={0.55} />
          <Stop offset="70%" stopColor="#F0674F" stopOpacity={0.22} />
          <Stop offset="100%" stopColor="#F0674F" stopOpacity={0} />
        </RadialGradient>
      </Defs>

      {/* Soft drop shadow (logo grounding) */}
      <Ellipse cx="52" cy="92" rx="36" ry="7" fill={`url(#${shadowGrad})`} />

      {/* Stacked napkins peeking under the tart — matches logo staging */}
      <Rect x="16" y="78" width="70" height="16" rx="4" fill="#FFFFFF" stroke="#D7E2F2" strokeWidth="1.2" />
      <Rect x="13" y="74" width="70" height="16" rx="4" fill="#FFFFFF" stroke="#C9D8EE" strokeWidth="1.2" />

      {/* Tart body lifted so napkins stay visible */}
      <G transform="translate(0, -8)">
      {/* Outer flaky crust */}
      <Path d={crustOuter} fill={`url(#${crustGrad})`} />
      <Path d={crustOuter} fill={`url(#${crustDeep})`} />
      <Path d={crustOuter} fill="none" stroke="#8F4F1A" strokeWidth="1.5" strokeLinejoin="round" />

      {/* Concentric laminated rings (puff layers) */}
      <Path d={crustMid} fill="none" stroke="#FFF3D0" strokeWidth="2.4" strokeOpacity={0.5} strokeLinejoin="round" />
      <Path d={crustMid} fill="none" stroke="#A86528" strokeWidth="1.15" strokeOpacity={0.55} strokeLinejoin="round" />
      <Path
        d={crustInner}
        fill="none"
        stroke="#FFF8E4"
        strokeWidth="2.6"
        strokeOpacity={0.65}
        strokeLinejoin="round"
      />
      <Path
        d={crustInner}
        fill="none"
        stroke="#8F4F1A"
        strokeWidth="1.2"
        strokeOpacity={0.5}
        strokeLinejoin="round"
      />

      {/* Radial flake ridges — light then dark pairs for crisp layering */}
      <Path
        d={
          'M50 10 L50 22 M70 14 L65 27 M85 30 L75 40 M90 52 L78 52 M84 72 L72 66 ' +
          'M68 90 L62 78 M50 93 L50 80 M32 90 L38 78 M16 72 L28 66 M10 52 L22 52 ' +
          'M15 30 L25 40 M30 14 L35 27 M58 11 L56 22 M80 20 L72 32 M92 42 L80 46 ' +
          'M88 62 L76 60 M76 84 L68 74 M40 92 L42 80 M20 84 L30 74 M8 64 L20 60 ' +
          'M8 40 L20 44 M22 18 L32 28'
        }
        stroke="#FFF8E4"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeOpacity={0.62}
        fill="none"
      />
      <Path
        d={
          'M50 12 L50 23 M68 16 L64 28 M83 32 L74 41 M88 52 L77 52 M82 70 L71 65 ' +
          'M66 88 L61 77 M50 91 L50 79 M34 88 L39 77 M18 70 L29 65 M12 52 L23 52 ' +
          'M17 32 L26 41 M32 16 L36 28 M60 13 L58 23 M78 22 L71 33 M90 44 L79 47 ' +
          'M86 64 L75 61 M74 82 L67 73 M42 90 L43 79 M22 82 L31 73 M10 62 L21 59 ' +
          'M10 42 L21 45 M24 20 L33 29'
        }
        stroke="#7A4218"
        strokeWidth="1.05"
        strokeLinecap="round"
        strokeOpacity={0.48}
        fill="none"
      />

      {/* Top-left crust highlight ridge (logo lighting) */}
      <Path
        d="M28 18 Q40 12 52 14 Q62 16 70 22"
        fill="none"
        stroke="#FFFDF5"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeOpacity={0.55}
      />

      {/* Inner crust shelf — thicker pastry ring like the logo */}
      <Path d={crustInner} fill="#C98438" fillOpacity={0.45} />
      <Circle cx="50" cy="52" r="25" fill="#8F4F1A" fillOpacity={0.12} />

      {/* Glossy custard (smaller than crust so the rim reads clearly) */}
      <Circle cx="50" cy="52" r="23.5" fill={`url(#${custardGrad})`} />
      <Circle
        cx="50"
        cy="52"
        r="23.5"
        fill="none"
        stroke="#C98438"
        strokeWidth="1.5"
        strokeOpacity={0.5}
      />
      <Ellipse cx="42" cy="44" rx="12" ry="7" fill={`url(#${shineGrad})`} />
      <Ellipse cx="37" cy="41" rx="4.5" ry="2" fill="#FFFFFF" fillOpacity={0.38} />
      <Ellipse cx="57" cy="58" rx="8" ry="4" fill="#C98438" fillOpacity={0.12} />

      {/* Caramelized spots — amber toast, not dark “chips” */}
      <Path
        d="M30 39 C33 36 39 36 40 40 C42 43 39 46 35 46 C31 47 28 43 30 39 Z"
        fill="#A65C24"
        fillOpacity={0.9}
      />
      <Path d="M33 39 C35 37 38 38 37 41 C36 42 33 42 33 39 Z" fill="#6B3514" fillOpacity={0.55} />
      <Path
        d="M62 37 C65 34 71 35 72 39 C73 43 69 45 65 44 C61 44 59 40 62 37 Z"
        fill="#B8682A"
        fillOpacity={0.88}
      />
      <Path d="M65 37 C67 36 70 37 69 40 C68 41 65 40 65 37 Z" fill="#6B3514" fillOpacity={0.5} />
      <Path
        d="M66 54 C69 52 74 53 74 57 C74 60 70 62 67 60 C64 59 64 56 66 54 Z"
        fill="#A65C24"
        fillOpacity={0.8}
      />
      <Path
        d="M35 61 C38 58 43 59 44 63 C44 66 40 67 37 66 C33 65 33 63 35 61 Z"
        fill="#B8682A"
        fillOpacity={0.78}
      />
      <Ellipse cx="50" cy="64" rx="3.2" ry="1.8" fill="#C8742A" fillOpacity={0.55} />
      <Circle cx="58" cy="46" r="1.3" fill="#8B4518" fillOpacity={0.45} />
      <Circle cx="44" cy="48" r="1" fill="#A65C24" fillOpacity={0.4} />
      {/* Tiny gloss dots on toast spots */}
      <Circle cx="33" cy="38" r="0.9" fill="#fff" fillOpacity={0.4} />
      <Circle cx="66" cy="36.5" r="0.8" fill="#fff" fillOpacity={0.35} />

      {face ? (
        <G>
          {/* Soft blush */}
          <Ellipse cx="37" cy="55" rx="5" ry="3.2" fill={`url(#${blushGrad})`} />
          <Ellipse cx="63" cy="55" rx="5" ry="3.2" fill={`url(#${blushGrad})`} />
          {/* Happy closed eyes + outer lashes (logo face) */}
          <Path
            d="M35 48 Q40 43.5 45 48"
            fill="none"
            stroke="#2A1A12"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <Path
            d="M55 48 Q60 43.5 65 48"
            fill="none"
            stroke="#2A1A12"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <Path
            d="M34.2 46.4 L32.6 44.6 M33.4 48.6 L31.6 48.2 M34 50.4 L32.6 51.4"
            fill="none"
            stroke="#2A1A12"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <Path
            d="M65.8 46.4 L67.4 44.6 M66.6 48.6 L68.4 48.2 M66 50.4 L67.4 51.4"
            fill="none"
            stroke="#2A1A12"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Soft smile */}
          <Path
            d="M46 56.5 Q50 60.5 54 56.5"
            fill="none"
            stroke="#2A1A12"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </G>
      ) : null}
      </G>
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
