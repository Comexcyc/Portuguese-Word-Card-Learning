import { SCENES } from '@/data/words';
import { WORD_EMOJI } from '@/data/word-emoji';
import { type ColorSchemeName, palettes, surfaceAccent, surfaceTint } from '@/theme';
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
  'road-signs': 'diamonds',
  vehicle: 'stripes',
  traffic: 'dashes',
  licence: 'checks',
};

const MOTIF: Record<PartOfSpeech, VisualMotif> = {
  noun: 'object',
  verb: 'action',
  adjective: 'quality',
  adverb: 'symbol',
  other: 'symbol',
};

/** Words outside every scene take their colours from the part of speech instead (light tokens as base). */
function posStyle(scheme: ColorSchemeName): Record<PartOfSpeech, { tint: string; accent: string; emoji: string }> {
  const c = palettes[scheme];
  return {
    noun: { tint: c.azulejoSoft, accent: c.azulejo, emoji: '🐟' },
    verb: { tint: c.custardSoft, accent: c.caramel, emoji: '🏃' },
    adjective: { tint: c.coralSoft, accent: c.coral, emoji: '✨' },
    adverb: { tint: c.seaSoft, accent: c.sea, emoji: '🧭' },
    other: { tint: c.azulejoMist, accent: c.inkSoft, emoji: '🔗' },
  };
}

const sceneById = new Map(SCENES.map((scene) => [scene.id, scene]));

/** Picks the card-back visual: per-word emoji, scene pattern + colours (or part-of-speech colours), part-of-speech motif. */
export function getWordVisual(word: Word, scheme: ColorSchemeName = 'light'): WordVisual {
  // Guard against `.map(getWordVisual)` passing the array index as the 2nd arg.
  const mode: ColorSchemeName = scheme === 'dark' ? 'dark' : 'light';
  const scene = word.scene ? sceneById.get(word.scene) : undefined;
  const pos = posStyle(mode)[word.partOfSpeech];
  const picked = WORD_EMOJI.get(word.id);
  const emoji = picked ?? [scene?.emoji ?? pos.emoji];
  const rawTint = scene?.tint ?? pos.tint;
  const rawAccent = scene?.accent ?? pos.accent;
  return {
    emoji,
    motif: MOTIF[word.partOfSpeech],
    pattern: scene ? SCENE_PATTERN[scene.id] : 'tiles',
    tint: scene ? surfaceTint(rawTint, mode) : rawTint,
    accent: scene ? surfaceAccent(rawAccent, mode) : rawAccent,
    source: picked ? 'word' : 'fallback',
  };
}
