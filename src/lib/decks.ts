import { SCENES, words } from '@/data/words';
import type { SceneDef } from '@/data/words';
import type { SceneId, Word } from '@/types/word';

export const ALL_DECK = 'all';
export const GENERAL_DECK = 'general';

export type DeckId = typeof ALL_DECK | typeof GENERAL_DECK | SceneId;

export type Deck = {
  id: DeckId;
  emoji: string;
  zh: string;
  pt: string;
  tint: string;
  accent: string;
  words: Word[];
};

const ALL: Omit<Deck, 'words'> = {
  id: ALL_DECK,
  emoji: '🐟',
  zh: '全部混合',
  pt: 'Tudo misturado',
  tint: '#DCE8F7',
  accent: '#1D4F9C',
};

const GENERAL: Omit<Deck, 'words'> = {
  id: GENERAL_DECK,
  emoji: '🧩',
  zh: '通用词汇',
  pt: 'Geral',
  tint: '#EEF4FB',
  accent: '#4B6288',
};

function fromScene({ id, emoji, zh, pt, tint, accent }: SceneDef): Omit<Deck, 'words'> {
  return { id, emoji, zh, pt, tint, accent };
}

/** Mixed deck first, then scene decks, then the general pool of words without a scene. */
export const decks: Deck[] = [ALL, ...SCENES.map(fromScene), GENERAL].map((meta) => ({
  ...meta,
  words:
    meta.id === ALL_DECK
      ? words
      : words.filter((w) => (meta.id === GENERAL_DECK ? w.scene === undefined : w.scene === meta.id)),
}));

const byId = new Map(decks.map((d) => [d.id, d]));

/** Unknown or missing ids fall back to the mixed deck. */
export function getDeck(id: string | undefined): Deck {
  return (id ? byId.get(id as DeckId) : undefined) ?? byId.get(ALL_DECK)!;
}

/** Deck a word is shown under when studying the mixed deck; scene-less words show as general. */
export function getSceneDeck(scene: SceneId | undefined): Deck | undefined {
  return byId.get(scene ?? GENERAL_DECK);
}
