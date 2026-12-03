import { SCENES } from '@/data/words';
import { WORD_EMOJI } from '@/data/word-emoji';
import { colors } from '@/theme';
import type { PartOfSpeech, SceneId, Word } from '@/types/word';

/** Repeating background motif drawn behind the emoji; each scene gets its own so a deck feels like one visual family. */
export type VisualPattern =
  | 'stars'
  | 'hearts'
  | 'petals'
  | 'stripes'
  | 'dots'
  | 'checks'
  | 'bubbles'
  | 'dashes'
  | 'zigzag'
  | 'grid'
  | 'lines'
  | 'crosses'
  | 'waves'
  | 'rings'
  | 'diamonds'
  | 'confetti'
  | 'tiles';

/** How the emoji is dressed: things sit still, actions get motion marks, qualities sparkle, function words sit in a dashed ring. */
export type VisualMotif = 'object' | 'action' | 'quality' | 'symbol';

/** `word`: hand-picked emoji for this word; `fallback`: scene or part-of-speech default. */
export type VisualSource = 'word' | 'fallback';

export type WordVisual = {
  emoji: readonly string[];
  motif: VisualMotif;
  pattern: VisualPattern;
  tint: string;
  accent: string;
  source: VisualSource;
};

const SCENE_PATTERN: Record<SceneId, VisualPattern> = {
  greetings: 'stars',
  family: 'petals',
  home: 'stripes',
  supermarket: 'dots',
  restaurant: 'checks',
  shopping: 'bubbles',
  city: 'dashes',
  travel: 'zigzag',
  work: 'grid',
  school: 'lines',
  health: 'crosses',
  nature: 'waves',
  time: 'rings',
  numbers: 'diamonds',
  leisure: 'confetti',
  tech: 'grid',
  feelings: 'hearts',
};

const MOTIF: Record<PartOfSpeech, VisualMotif> = {
  noun: 'object',
  verb: 'action',
  adjective: 'quality',
  adverb: 'symbol',
  other: 'symbol',
};

/** Words outside every scene take their colours from the part of speech instead. */
const POS_STYLE: Record<PartOfSpeech, { tint: string; accent: string; emoji: string }> = {
  noun: { tint: colors.azulejoSoft, accent: colors.azulejo, emoji: '🐟' },
  verb: { tint: colors.custardSoft, accent: colors.caramel, emoji: '🏃' },
  adjective: { tint: colors.coralSoft, accent: colors.coral, emoji: '✨' },
  adverb: { tint: colors.seaSoft, accent: colors.sea, emoji: '🧭' },
  other: { tint: colors.azulejoMist, accent: colors.inkSoft, emoji: '🔗' },
};

const sceneById = new Map(SCENES.map((scene) => [scene.id, scene]));

/** Picks the card-back visual: per-word emoji, scene pattern + colours (or part-of-speech colours), part-of-speech motif. */
export function getWordVisual(word: Word): WordVisual {
  const scene = word.scene ? sceneById.get(word.scene) : undefined;
  const pos = POS_STYLE[word.partOfSpeech];
  const picked = WORD_EMOJI.get(word.id);
  const emoji = picked ?? [scene?.emoji ?? pos.emoji];
  return {
    emoji,
    motif: MOTIF[word.partOfSpeech],
    pattern: scene ? SCENE_PATTERN[scene.id] : 'tiles',
    tint: scene?.tint ?? pos.tint,
    accent: scene?.accent ?? pos.accent,
    source: picked ? 'word' : 'fallback',
  };
}
