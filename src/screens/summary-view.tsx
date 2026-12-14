import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { Estrela, Sardinha, TilePattern, Wave } from '@/components/art';
import { BouncingNata } from '@/components/home-motion';
import { ScreenContainer } from '@/components/screen-container';
import { colors, fonts, radii } from '@/theme';

type Props = {
  total: number;
  missed: number;
  onRestart: () => void;
  onHome: () => void;
};

export function SummaryView({ total, missed, onRestart, onHome }: Props) {
  const { width } = useWindowDimensions();
  const firstTry = total - missed;

  return (
    <ScreenContainer edges={['left', 'right', 'bottom']}>
      <View style={[styles.hero, { width }]}>
        <TilePattern width={width} height={HERO} />
        <View pointerEvents="none" style={styles.wash} />
        <View style={styles.plate}>
          <BouncingNata size={120} bounce={false} />
        </View>
        <View pointerEvents="none" style={[styles.deco, { left: 26, top: 34 }]}>
          <Estrela size={28} color={colors.custard} />
        </View>
        <View pointerEvents="none" style={[styles.deco, { right: 28, top: 50 }]}>
          <Estrela size={22} />
        </View>
        <View pointerEvents="none" style={[styles.deco, { right: 18, bottom: 46 }]}>
          <Sardinha size={50} flip />
        </View>
        <View pointerEvents="none" style={styles.wave}>
          <Wave width={width} />
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>Parabéns!</Text>
        <Text style={styles.subtitle}>本轮完成 · Session complete</Text>

        <View style={styles.stats}>
          <Stat value={total} label="本轮词数" accent={colors.azulejo} bg={colors.azulejoMist} border={colors.line} />
          <Stat value={firstTry} label="一次就会" accent={colors.sea} bg={colors.seaSoft} border="#A8E0D6" />
          <Stat value={missed} label="需要巩固" accent={colors.coral} bg={colors.coralSoft} border="#F8BBAE" />
        </View>

        <Pressable accessibilityRole="button" style={({ pressed }) => [styles.primary, pressed && styles.pressed]} onPress={onRestart}>
          <Text style={styles.primaryLabel}>再来一组 · Outra vez</Text>
        </Pressable>
        <Pressable accessibilityRole="button" style={styles.secondary} onPress={onHome}>
          <Text style={styles.secondaryLabel}>返回首页 · Início</Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

function Stat({ value, label, accent, bg, border }: { value: number; label: string; accent: string; bg: string; border: string }) {
  return (
    <View style={[styles.stat, { backgroundColor: bg, borderColor: border }]}>
      <Text style={[styles.statValue, { color: accent }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const HERO = 240;

const styles = StyleSheet.create({
  hero: { height: HERO, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  wash: { ...StyleSheet.absoluteFill, backgroundColor: '#fff', opacity: 0.55 },
  plate: {
    width: 168,
    height: 168,
    borderRadius: 84,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 12,
    backgroundColor: colors.tile,
    borderWidth: 3,
    borderColor: colors.azulejo,
    marginBottom: 10,
  },
  deco: { position: 'absolute' },
  wave: { position: 'absolute', bottom: -1, left: 0 },
  body: { flex: 1, alignItems: 'center', paddingHorizontal: 24, gap: 6 },
  title: { fontFamily: fonts.displayBold, fontSize: 36, color: colors.azulejoDeep },
  subtitle: { fontFamily: fonts.bodyMedium, fontSize: 16, color: colors.inkSoft },
  stats: { flexDirection: 'row', gap: 10, marginTop: 14, alignSelf: 'stretch' },
  stat: { flex: 1, alignItems: 'center', paddingVertical: 14, borderRadius: radii.md, borderWidth: 1.5 },
  statValue: { fontFamily: fonts.displayBold, fontSize: 32 },
  statLabel: { fontFamily: fonts.bodyBold, fontSize: 12, color: colors.inkSoft },
  primary: {
    marginTop: 20,
    alignSelf: 'stretch',
    paddingVertical: 16,
    borderRadius: radii.lg,
    alignItems: 'center',
    backgroundColor: colors.azulejo,
    borderBottomWidth: 5,
    borderBottomColor: colors.azulejoDeep,
  },
  pressed: { transform: [{ translateY: 2 }], borderBottomWidth: 3 },
  primaryLabel: { color: '#fff', fontSize: 22, fontFamily: fonts.displayBold },
  secondary: { alignSelf: 'stretch', paddingVertical: 12, alignItems: 'center' },
  secondaryLabel: { color: colors.azulejo, fontSize: 17, fontFamily: fonts.display },
});
