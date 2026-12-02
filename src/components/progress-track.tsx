import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Sardinha } from '@/components/art';
import { colors, fonts } from '@/theme';

const FISH = 40;

type Props = { done: number; total: number };

/** Progress bar where a little sardine swims along the filled water. */
export function ProgressTrack({ done, total }: Props) {
  const [width, setWidth] = useState(0);
  const ratio = total > 0 ? Math.min(done / total, 1) : 0;
  const fishLeft = Math.max(0, (width - FISH) * ratio);

  return (
    <View style={styles.row}>
      <View style={styles.trackWrap} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${ratio * 100}%` }]} />
        </View>
        <View pointerEvents="none" style={[styles.fish, { left: fishLeft }]}>
          <Sardinha size={FISH} />
        </View>
      </View>
      <Text style={styles.text}>
        {done}
        <Text style={styles.total}> / {total}</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  trackWrap: { flex: 1, height: FISH / 2 + 8, justifyContent: 'center' },
  track: { height: 10, borderRadius: 5, backgroundColor: colors.azulejoSoft, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 5, backgroundColor: colors.azulejo },
  fish: { position: 'absolute', top: 0 },
  text: { fontFamily: fonts.display, fontSize: 18, color: colors.azulejo, fontVariant: ['tabular-nums'] },
  total: { fontFamily: fonts.bodyMedium, fontSize: 14, color: colors.inkFaint },
});
