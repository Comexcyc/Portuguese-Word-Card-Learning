import { type ReactNode, useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { PastelDeNata, Sardinha, TilePattern } from '@/components/art';
import { colors } from '@/theme';

/** JS driver on web (native module missing); native driver elsewhere for transform/opacity. */
const USE_NATIVE = Platform.OS !== 'web';

/** Slow back-and-forth loop (0 → 1 → 0). */
export function useLoop(durationMs: number, delayMs = 0): Animated.Value {
  const [value] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const half = Math.max(200, Math.round(durationMs / 2));
    const anim = Animated.loop(
      Animated.sequence([
        Animated.delay(delayMs),
        Animated.timing(value, {
          toValue: 1,
          duration: half,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE,
        }),
        Animated.timing(value, {
          toValue: 0,
          duration: half,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: USE_NATIVE,
        }),
      ]),
    );
    anim.start();
    return () => {
      anim.stop();
      value.stopAnimation();
    };
  }, [delayMs, durationMs, value]);

  return value;
}

type SwimProps = {
  size?: number;
  color?: string;
  flip?: boolean;
  style?: StyleProp<ViewStyle>;
};

/** Gentle horizontal swim + soft wiggle for hero sardinhas. */
export function SwimmingSardinha({ size = 54, color, flip = false, style }: SwimProps) {
  const t = useLoop(2800, flip ? 350 : 0);
  const x = t.interpolate({ inputRange: [0, 1], outputRange: flip ? [10, -12] : [-10, 14] });
  const y = t.interpolate({ inputRange: [0, 1], outputRange: [2, -5] });
  const rotate = t.interpolate({
    inputRange: [0, 1],
    outputRange: flip ? ['6deg', '-7deg'] : ['-6deg', '7deg'],
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[style, { transform: [{ translateX: x }, { translateY: y }, { rotate }] }]}
    >
      <Sardinha size={size} color={color} flip={flip} />
    </Animated.View>
  );
}

/** Soft bounce for the pastel de nata in the hero arch. */
export function BouncingNata({ size = 112 }: { size?: number }) {
  const t = useLoop(2000);
  const y = t.interpolate({ inputRange: [0, 1], outputRange: [0, -11] });
  const scale = t.interpolate({ inputRange: [0, 1], outputRange: [1, 1.06] });

  return (
    <Animated.View style={{ transform: [{ translateY: y }, { scale }] }}>
      <PastelDeNata size={size} />
    </Animated.View>
  );
}

/** Soft opacity shimmer over the azulejo hero wash — slow, not flashy. */
export function SoftTileShimmer({ width, height }: { width: number; height: number }) {
  const t = useLoop(4800);
  const opacity = t.interpolate({ inputRange: [0, 1], outputRange: [0.38, 0.64] });

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <TilePattern width={width} height={height} />
      <Animated.View pointerEvents="none" style={[styles.wash, { opacity }]} />
    </View>
  );
}

/** Subtle breathing pulse for the primary start CTA. */
export function BreathingPulse({
  active,
  children,
  style,
}: {
  active: boolean;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const t = useLoop(2600);
  const scale = t.interpolate({ inputRange: [0, 1], outputRange: [1, 1.028] });

  if (!active) {
    return <View style={style}>{children}</View>;
  }

  return <Animated.View style={[style, { transform: [{ scale }] }]}>{children}</Animated.View>;
}

/** Light vertical float for a selected deck-tile emoji. */
export function FloatingEmoji({ children, active }: { children: ReactNode; active: boolean }) {
  const t = useLoop(2000);
  const y = t.interpolate({ inputRange: [0, 1], outputRange: [0, -7] });

  if (!active) {
    return <>{children}</>;
  }

  return <Animated.View style={{ transform: [{ translateY: y }] }}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  wash: { ...StyleSheet.absoluteFill, backgroundColor: colors.tile },
});
