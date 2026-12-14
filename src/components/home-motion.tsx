import { type ReactNode, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { Estrela, PastelDeNata, Sardinha, TilePattern } from '@/components/art';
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

type NataMotionProps = {
  size?: number;
  /** Idle float loop (home hero). */
  bounce?: boolean;
};

/**
 * Pastel de nata with optional idle bounce + tap play:
 * press squish, spring release, soft wiggle, and a brief star pop.
 */
export function BouncingNata({ size = 112, bounce = true }: NataMotionProps) {
  const idle = useLoop(2000);
  const [squish] = useState(() => new Animated.Value(0));
  const [react] = useState(() => new Animated.Value(0));
  const [showStars, setShowStars] = useState(false);
  const reacting = useRef(false);
  const starTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (starTimer.current) clearTimeout(starTimer.current);
    };
  }, []);

  const idleY = idle.interpolate({ inputRange: [0, 1], outputRange: bounce ? [0, -11] : [0, 0] });
  const idleScale = idle.interpolate({
    inputRange: [0, 1],
    outputRange: bounce ? [1, 1.06] : [1, 1],
  });

  const pressScaleX = squish.interpolate({ inputRange: [0, 1], outputRange: [1, 1.07] });
  const pressScaleY = squish.interpolate({ inputRange: [0, 1], outputRange: [1, 0.9] });
  /** Soft 3D tilt while pressed / reacting (logo art stays the source of truth). */
  const tiltX = squish.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '14deg'] });
  const reactRotate = react.interpolate({
    inputRange: [0, 0.35, 0.7, 1],
    outputRange: ['0deg', '-12deg', '10deg', '0deg'],
  });
  const reactTilt = react.interpolate({
    inputRange: [0, 0.4, 1],
    outputRange: ['0deg', '-8deg', '0deg'],
  });
  const reactLift = react.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0, -16, 0] });
  const reactPop = react.interpolate({ inputRange: [0, 0.35, 1], outputRange: [1, 1.1, 1] });
  const starOpacity = react.interpolate({ inputRange: [0, 0.2, 0.75, 1], outputRange: [0, 1, 1, 0] });
  const starScale = react.interpolate({ inputRange: [0, 0.35, 1], outputRange: [0.4, 1.15, 0.7] });

  const playTap = () => {
    if (reacting.current) return;
    reacting.current = true;
    setShowStars(true);
    if (starTimer.current) clearTimeout(starTimer.current);

    Animated.parallel([
      Animated.spring(squish, {
        toValue: 0,
        friction: 5,
        tension: 160,
        useNativeDriver: USE_NATIVE,
      }),
      Animated.sequence([
        Animated.timing(react, {
          toValue: 1,
          duration: 520,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: USE_NATIVE,
        }),
        Animated.timing(react, {
          toValue: 0,
          duration: 0,
          useNativeDriver: USE_NATIVE,
        }),
      ]),
    ]).start(() => {
      reacting.current = false;
    });

    starTimer.current = setTimeout(() => setShowStars(false), 560);
  };

  return (
    <Animated.View style={{ transform: [{ translateY: idleY }, { scale: idleScale }] }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Pastel de nata · 戳一戳蛋挞"
        hitSlop={8}
        onPressIn={() => {
          Animated.spring(squish, {
            toValue: 1,
            friction: 7,
            tension: 220,
            useNativeDriver: USE_NATIVE,
          }).start();
        }}
        onPressOut={() => {
          if (!reacting.current) {
            Animated.spring(squish, {
              toValue: 0,
              friction: 6,
              tension: 180,
              useNativeDriver: USE_NATIVE,
            }).start();
          }
        }}
        onPress={playTap}
      >
        <Animated.View
          style={{
            width: size,
            height: size,
            borderRadius: size * 0.22,
            overflow: 'hidden',
            alignItems: 'center',
            justifyContent: 'center',
            transform: [
              { perspective: 700 },
              { translateY: reactLift },
              { rotateX: tiltX },
              { rotateY: reactTilt },
              { scaleX: pressScaleX },
              { scaleY: pressScaleY },
              { scale: reactPop },
              { rotate: reactRotate },
            ],
          }}
        >
          <PastelDeNata size={size} />
          {showStars ? (
            <Animated.View
              pointerEvents="none"
              style={[styles.starBurst, { opacity: starOpacity, transform: [{ scale: starScale }] }]}
            >
              <View style={[styles.star, { top: 0, left: size * 0.06 }]}>
                <Estrela size={Math.round(size * 0.26)} color={colors.custard} />
              </View>
              <View style={[styles.star, { top: 6, right: size * 0.02 }]}>
                <Estrela size={Math.round(size * 0.22)} />
              </View>
              <View style={[styles.star, { bottom: size * 0.14, left: -2 }]}>
                <Estrela size={Math.round(size * 0.18)} color={colors.coral} />
              </View>
            </Animated.View>
          ) : null}
        </Animated.View>
      </Pressable>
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
  starBurst: { ...StyleSheet.absoluteFill },
  star: { position: 'absolute' },
});
