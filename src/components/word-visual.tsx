import { useEffect, useId, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, G, Path, Pattern, Rect } from 'react-native-svg';

import { getWordVisual, type VisualPattern, type WordVisual as Visual } from '@/lib/word-visual';
import { useTheme } from '@/theme-context';
import type { Word } from '@/types/word';

type Props = {
  word: Word;
  /** True once the card is showing its back; replays the pop-in each time. */
  active: boolean;
  /** Overall height in px (default 88). */
  height?: number;
};

const CELL = 24;

/** Emoji memory scene for the card back: scene-patterned panel + a sticker with 1-3 emoji dressed by part of speech. */
export function WordVisual({ word, active, height = 88 }: Props) {
  const { colors, scheme } = useTheme();
  const visual = getWordVisual(word, scheme);
  const [pop] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!active) {
      pop.setValue(0);
      return;
    }
    Animated.sequence([
      Animated.delay(140),
      Animated.spring(pop, { toValue: 1, friction: 5, tension: 120, useNativeDriver: true }),
    ]).start();
  }, [active, pop]);

  const size = Math.round(height * ([0.5, 0.44, 0.36, 0.3][Math.min(visual.emoji.length, 4) - 1] ?? 0.3));
  const scale = pop.interpolate({ inputRange: [0, 1], outputRange: [0.5, 1] });
  const tilt = visual.motif === 'action' ? '-6deg' : '0deg';

  return (
    <View
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={[styles.panel, { height, backgroundColor: visual.tint, borderColor: visual.accent }]}
    >
      <PatternLayer pattern={visual.pattern} color={visual.accent} />
      <Decor visual={visual} height={height} fill={colors.custard} />
      <Animated.View
        style={[
          styles.sticker,
          visual.motif === 'symbol' && { borderStyle: 'dashed' },
          {
            borderColor: visual.accent,
            backgroundColor: colors.tile,
            shadowColor: colors.azulejoDeep,
            opacity: pop,
            transform: [{ scale }, { rotate: tilt }],
          },
        ]}
      >
        {visual.emoji.map((e, i) => (
          <Text key={`${e}-${i}`} style={[styles.emoji, { fontSize: size, lineHeight: Math.round(size * 1.3) }]}>
            {e}
          </Text>
        ))}
      </Animated.View>
    </View>
  );
}

function Decor({ visual, height, fill }: { visual: Visual; height: number; fill: string }) {
  if (visual.motif === 'action') {
    return <MotionMarks color={visual.accent} height={height} />;
  }
  if (visual.motif === 'quality') {
    return (
      <>
        <Sparkle style={{ left: '12%', top: 7 }} size={20} color={visual.accent} fill={fill} />
        <Sparkle style={{ right: '15%', top: 11 }} size={15} color={visual.accent} fill={fill} />
        <Sparkle style={{ right: '10%', bottom: 9 }} size={19} color={visual.accent} fill={fill} />
        <Sparkle style={{ left: '17%', bottom: 11 }} size={14} color={visual.accent} fill={fill} />
      </>
    );
  }
  return null;
}

function MotionMarks({ color, height }: { color: string; height: number }) {
  const gap = Math.round(height * 0.17);
  const mid = height / 2;
  const rows = [
    { y: mid - gap, from: 22, to: 52 },
    { y: mid, from: 4, to: 52 },
    { y: mid + gap, from: 22, to: 52 },
  ];
  return (
    <View style={styles.motion}>
      <Svg width={56} height={height}>
        {rows.map((r) => (
          <Path key={r.y} d={`M${r.from} ${r.y} H${r.to}`} stroke={color} strokeWidth={4.5} strokeLinecap="round" />
        ))}
      </Svg>
    </View>
  );
}

function Sparkle({ style, size, color, fill }: { style: object; size: number; color: string; fill: string }) {
  return (
    <View style={[styles.sparkle, style]}>
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          d="M12 1 Q13.5 10.5 23 12 Q13.5 13.5 12 23 Q10.5 13.5 1 12 Q10.5 10.5 12 1 Z"
          fill={fill}
          stroke={color}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}

function PatternLayer({ pattern, color }: { pattern: VisualPattern; color: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <View style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%">
        <Defs>
          <Pattern id={id} width={CELL} height={CELL} patternUnits="userSpaceOnUse">
            <PatternCell pattern={pattern} color={color} />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${id})`} fillOpacity={0.24} />
      </Svg>
    </View>
  );
}

function PatternCell({ pattern, color }: { pattern: VisualPattern; color: string }) {
  const line = { stroke: color, strokeWidth: 2, strokeLinecap: 'round', fill: 'none' } as const;
  switch (pattern) {
    case 'stars':
      return <Path d="M12 3 Q13 11 21 12 Q13 13 12 21 Q11 13 3 12 Q11 11 12 3 Z" fill={color} />;
    case 'hearts':
      return <Path d="M12 20 C3 13 4 6 8.5 6 C10.5 6 11.7 7.3 12 8.5 C12.3 7.3 13.5 6 15.5 6 C20 6 21 13 12 20 Z" fill={color} />;
    case 'stripes':
      return <Path d="M-2 14 L14 -2 M10 26 L26 10 M-2 26 L26 -2" {...line} strokeWidth={3} />;
    case 'lines':
      return <Path d="M0 6 H24 M0 18 H24" {...line} strokeWidth={1.6} />;
    case 'dots':
      return (
        <G fill={color}>
          <Circle cx="6" cy="6" r="2.6" />
          <Circle cx="18" cy="18" r="2.6" />
        </G>
      );
    case 'checks':
      return (
        <G fill={color}>
          <Rect x="0" y="0" width="12" height="12" />
          <Rect x="12" y="12" width="12" height="12" />
        </G>
      );
    case 'bubbles':
      return (
        <G {...line}>
          <Circle cx="8" cy="9" r="5" />
          <Circle cx="19" cy="19" r="3" />
        </G>
      );
    case 'petals':
      return (
        <G fill={color}>
          <Circle cx="12" cy="6.5" r="3.2" />
          <Circle cx="12" cy="17.5" r="3.2" />
          <Circle cx="6.5" cy="12" r="3.2" />
          <Circle cx="17.5" cy="12" r="3.2" />
        </G>
      );
    case 'dashes':
      return <Path d="M2 6 H10 M14 18 H22" {...line} strokeWidth={3} />;
    case 'zigzag':
      return <Path d="M0 15 L6 8 L12 15 L18 8 L24 15" {...line} />;
    case 'grid':
      return <Path d="M0 0.8 H24 M0.8 0 V24" {...line} strokeWidth={1.5} />;
    case 'crosses':
      return <Path d="M12 6 V18 M6 12 H18" {...line} strokeWidth={3} />;
    case 'waves':
      return <Path d="M0 12 Q6 4 12 12 T24 12" {...line} />;
    case 'rings':
      return (
        <G {...line}>
          <Circle cx="12" cy="12" r="8" />
          <Circle cx="12" cy="12" r="2.5" fill={color} />
        </G>
      );
    case 'diamonds':
      return <Path d="M12 3 L21 12 L12 21 L3 12 Z" {...line} />;
    case 'confetti':
      return (
        <G fill={color}>
          <Circle cx="5" cy="6" r="2" />
          <Rect x="15" y="4" width="5" height="3" rx="1" transform="rotate(30 17 5)" />
          <Rect x="6" y="16" width="5" height="3" rx="1" transform="rotate(-25 8 17)" />
          <Circle cx="18" cy="18" r="2" />
        </G>
      );
    case 'tiles':
      return (
        <G>
          <Path d="M12 3 L21 12 L12 21 L3 12 Z" {...line} />
          <Circle cx="12" cy="12" r="2.6" fill={color} />
        </G>
      );
  }
}

const styles = StyleSheet.create({
  panel: {
    alignSelf: 'stretch',
    borderRadius: 22,
    borderWidth: 2,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sticker: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 18,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 2.5,
    shadowOpacity: 0.14,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  emoji: { includeFontPadding: false, textAlign: 'center' },
  motion: { position: 'absolute', top: 0, bottom: 0, left: '8%' },
  sparkle: { position: 'absolute' },
});
