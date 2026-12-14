import * as Haptics from 'expo-haptics';

import type { Grade } from '@/types/word';

/** Subtle impact styles: hardest → easiest stays light, not rumble-y. */
const GRADE_IMPACT: Record<Grade, Haptics.ImpactFeedbackStyle> = {
  again: Haptics.ImpactFeedbackStyle.Soft,
  hard: Haptics.ImpactFeedbackStyle.Light,
  good: Haptics.ImpactFeedbackStyle.Light,
  easy: Haptics.ImpactFeedbackStyle.Medium,
};

/**
 * Fire a short grade-press haptic. Swallows errors so web / simulators /
 * devices without a vibrator never crash the study flow.
 */
export function hapticForGrade(grade: Grade): void {
  void Haptics.impactAsync(GRADE_IMPACT[grade]).catch(() => {
    /* no-op: unsupported platform or missing hardware */
  });
}
