import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { AzulejoCorner, Estrela, LisboaTram, Sardinha, TilePattern, TorreBelem, Wave } from '@/components/art';
import { BouncingNata } from '@/components/home-motion';
import { ScreenContainer } from '@/components/screen-container';
import { fonts, radii } from '@/theme';
import { useTheme } from '@/theme-context';

type Props = {
  total: number;
  missed: number;
  /** Distinct words left via 「留到下次」 this round. */
  deferred?: number;
  mode?: 'study' | 'review';
  remainingDue?: number;
  onRestart: () => void;
  onHome: () => void;
  onLearnNew?: () => void;
};

export function SummaryView({
  total,
  missed,
  deferred = 0,
  mode = 'study',
  remainingDue = 0,
  onRestart,
  onHome,
  onLearnNew,
}: Props) {
  const { width } = useWindowDimensions();
  const { colors } = useTheme();
  // Deferred words were missed at least once; they must not count as「一次就会」.
  const firstTry = total - missed;
  const review = mode === 'review';
  const moreDue = review && remainingDue > 0;

  return (
    <ScreenContainer edges={['left', 'right', 'bottom']}>
      <View style={[styles.hero, { width }]}>
        <TilePattern width={width} height={HERO} color={colors.azulejo} background={colors.tile} />
        <View pointerEvents="none" style={[styles.wash, { backgroundColor: colors.paper }]} />
        <View pointerEvents="none" style={[styles.deco, { left: 10, top: 10 }]}>
          <AzulejoCorner size={30} corner="tl" opacity={0.7} color={colors.azulejo} />
        </View>
        <View pointerEvents="none" style={[styles.deco, { right: 10, top: 10 }]}>
          <AzulejoCorner size={30} corner="tr" opacity={0.7} color={colors.azulejo} />
        </View>
        <View style={styles.plate}>
          <BouncingNata size={140} bounce={false} />
        </View>
        <View pointerEvents="none" style={[styles.deco, { left: 18, top: 40 }]}>
          <TorreBelem size={44} opacity={0.92} />
        </View>
        <View pointerEvents="none" style={[styles.deco, { right: 22, top: 44 }]}>
          <Estrela size={22} color={colors.custard} />
        </View>
        <View pointerEvents="none" style={[styles.deco, { right: 14, bottom: 42 }]}>
          <LisboaTram size={68} opacity={0.95} />
        </View>
        <View pointerEvents="none" style={[styles.deco, { left: 16, bottom: 44 }]}>
          <Sardinha size={44} />
        </View>
        <View pointerEvents="none" style={styles.wave}>
          <Wave width={width} color={colors.paper} />
        </View>
      </View>

      <View style={styles.body}>
        <Text style={[styles.title, { color: colors.azulejoDeep }]}>
          {review && !moreDue ? 'Bom trabalho!' : 'Parabéns!'}
        </Text>
        <Text style={[styles.subtitle, { color: colors.inkSoft }]}>
          {review
            ? moreDue
              ? `还剩 ${remainingDue} 个待复习`
              : '今日复习完成 · Review done'
            : '本轮完成 · Session complete'}
        </Text>

        <View style={styles.stats}>
          <Stat
            value={total}
            label={review ? '本轮复习' : '本轮词数'}
            accent={colors.azulejo}
            bg={colors.azulejoMist}
            border={colors.line}
          />
          <Stat value={firstTry} label="一次就会" accent={colors.sea} bg={colors.seaSoft} border={colors.line} />
          <Stat value={missed} label="需要巩固" accent={colors.coral} bg={colors.coralSoft} border={colors.line} />
        </View>

        {deferred > 0 ? (
          <Text style={[styles.deferred, { color: colors.inkSoft }]}>
            留到下次 {deferred} 个 · Deixar para a próxima
            {review ? '\n到期后会出现在今日复习' : ''}
          </Text>
        ) : null}

        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.primary,
            { backgroundColor: colors.azulejo, borderBottomColor: colors.azulejoDeep },
            pressed && styles.pressed,
          ]}
          onPress={moreDue ? onRestart : review && onLearnNew ? onLearnNew : onRestart}
        >
          <Text style={[styles.primaryLabel, { color: colors.onAzulejo }]}>
            {moreDue ? '继续复习 · Continuar' : review ? '学新词 · Aprender' : '再来一组 · Outra vez'}
          </Text>
        </Pressable>
        <Pressable accessibilityRole="button" style={styles.secondary} onPress={onHome}>
          <Text style={[styles.secondaryLabel, { color: colors.azulejo }]}>返回首页 · Início</Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

function Stat({ value, label, accent, bg, border }: { value: number; label: string; accent: string; bg: string; border: string }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.stat, { backgroundColor: bg, borderColor: border }]}>
      <Text style={[styles.statValue, { color: accent }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.inkSoft }]}>{label}</Text>
    </View>
  );
}

const HERO = 240;

const styles = StyleSheet.create({
  hero: { height: HERO, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  wash: { ...StyleSheet.absoluteFill, opacity: 0.55 },
  /** Transparent layout box — tart sits on the tile hero, matching home. */
  plate: {
    width: 140,
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  deco: { position: 'absolute' },
  wave: { position: 'absolute', bottom: -1, left: 0 },
  body: { flex: 1, alignItems: 'center', paddingHorizontal: 24, gap: 6 },
  title: { fontFamily: fonts.displayBold, fontSize: 36 },
  subtitle: { fontFamily: fonts.bodyMedium, fontSize: 16 },
  stats: { flexDirection: 'row', gap: 10, marginTop: 14, alignSelf: 'stretch' },
  stat: { flex: 1, alignItems: 'center', paddingVertical: 14, borderRadius: radii.md, borderWidth: 1.5 },
  statValue: { fontFamily: fonts.displayBold, fontSize: 32 },
  statLabel: { fontFamily: fonts.bodyBold, fontSize: 12 },
  deferred: {
    marginTop: 10,
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
  },
  primary: {
    marginTop: 20,
    alignSelf: 'stretch',
    paddingVertical: 16,
    borderRadius: radii.lg,
    alignItems: 'center',
    borderBottomWidth: 5,
  },
  pressed: { transform: [{ translateY: 2 }], borderBottomWidth: 3 },
  primaryLabel: { fontSize: 22, fontFamily: fonts.displayBold },
  secondary: { alignSelf: 'stretch', paddingVertical: 12, alignItems: 'center' },
  secondaryLabel: { fontSize: 17, fontFamily: fonts.display },
});
