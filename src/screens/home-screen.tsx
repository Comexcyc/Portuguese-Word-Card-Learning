import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { Estrela, PastelDeNata, Sardinha, TilePattern, Wave } from '@/components/art';
import { ScreenContainer } from '@/components/screen-container';
import { words } from '@/data/words';
import { SESSION_SIZE } from '@/lib/study-session';
import { colors, fonts, radii } from '@/theme';


export function HomeScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const heroHeight = Math.max(250, Math.min(340, Math.round(height * 0.36)));

  return (
    <ScreenContainer edges={['top', 'left', 'right', 'bottom']}>
      <View style={[styles.hero, { width, height: heroHeight }]}>
        <TilePattern width={width} height={heroHeight} />
        <View pointerEvents="none" style={styles.heroWash} />
        <View style={styles.arch}>
          <PastelDeNata size={132} />
        </View>
        <View pointerEvents="none" style={[styles.deco, { left: 22, top: 40 }]}>
          <Estrela size={26} />
        </View>
        <View pointerEvents="none" style={[styles.deco, { right: 24, top: 64 }]}>
          <Estrela size={20} color={colors.custard} />
        </View>
        <View pointerEvents="none" style={[styles.deco, { left: 18, bottom: 40 }]}>
          <Sardinha size={54} />
        </View>
        <View pointerEvents="none" style={[styles.deco, { right: 16, bottom: 52 }]}>
          <Sardinha size={44} flip color="#9CC6EE" />
        </View>
        <View pointerEvents="none" style={styles.wave}>
          <Wave width={width} />
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.greeting}>Olá! 👋</Text>
        <Text style={styles.title}>Portuguese Word Card</Text>
        <Text style={styles.titleZh}>葡语单词卡</Text>
        <Text style={styles.tagline}>像吃蛋挞一样，一口一个单词 · 欧洲葡语 pt-PT</Text>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/study')}
          style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
        >
          <Text style={styles.ctaLabel}>Vamos lá! 开始学习</Text>
          <Text style={styles.ctaSub}>Start studying · {SESSION_SIZE} 张卡片一组</Text>
        </Pressable>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{words.length}</Text>
            <Text style={styles.statLabel}>palavras · 单词</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statNumber}>A1–B1</Text>
            <Text style={styles.statLabel}>níveis · 等级</Text>
          </View>
        </View>
      </View>

      <View pointerEvents="none" style={styles.footer}>
        <TilePattern width={width} height={18} size={18} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  heroWash: { ...StyleSheet.absoluteFill, backgroundColor: '#fff', opacity: 0.55 },
  arch: {
    width: 190,
    height: 196,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 24,
    backgroundColor: colors.tile,
    borderTopLeftRadius: 95,
    borderTopRightRadius: 95,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    borderWidth: 3,
    borderColor: colors.azulejo,
    marginBottom: 14,
  },
  deco: { position: 'absolute' },
  wave: { position: 'absolute', bottom: -1, left: 0 },
  body: { flex: 1, alignItems: 'center', paddingHorizontal: 24, gap: 4 },
  greeting: { fontFamily: fonts.displayMedium, fontSize: 20, color: colors.caramel },
  title: { fontFamily: fonts.displayBold, fontSize: 30, color: colors.azulejoDeep, textAlign: 'center' },
  titleZh: { fontFamily: fonts.display, fontSize: 24, color: colors.azulejo, textAlign: 'center' },
  tagline: {
    marginTop: 6,
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.inkSoft,
    textAlign: 'center',
  },
  cta: {
    marginTop: 22,
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: radii.lg,
    backgroundColor: colors.azulejo,
    borderBottomWidth: 5,
    borderBottomColor: colors.azulejoDeep,
  },
  ctaPressed: { transform: [{ translateY: 2 }], borderBottomWidth: 3 },
  ctaLabel: { fontFamily: fonts.displayBold, fontSize: 24, color: '#fff' },
  ctaSub: { fontFamily: fonts.bodyMedium, fontSize: 13, color: colors.azulejoSoft, marginTop: 2 },
  stats: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignSelf: 'stretch',
    borderRadius: radii.md,
    backgroundColor: colors.custardSoft,
    borderWidth: 1.5,
    borderColor: colors.custard,
  },
  stat: { flex: 1, alignItems: 'center' },
  statNumber: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.caramel },
  statLabel: { fontFamily: fonts.bodyMedium, fontSize: 12, color: colors.inkSoft },
  statDivider: { width: 1.5, height: 30, backgroundColor: colors.custard },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 18 },
});
