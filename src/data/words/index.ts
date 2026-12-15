import type { Word } from '../../types/word';
import { a1Words } from './a1';
import { a1ExtraWords } from './a1-extra';
import { a2Words } from './a2';
import { a2ExtraWords } from './a2-extra';
import { b1Words } from './b1';
import { b1ExtraWords } from './b1-extra';
import { drivingA2Words, drivingB1Words } from './driving';
import { sceneByWordId } from './scenes';

export { SCENES, sceneWordIdLists } from './scenes';
export type { SceneDef } from './scenes';

/** Full starter vocabulary, ordered A1 -> A2 -> B1, tagged with each word's primary scene. */
export const words: Word[] = [
  ...a1Words,
  ...a1ExtraWords,
  ...a2Words,
  ...a2ExtraWords,
  ...drivingA2Words,
  ...b1Words,
  ...b1ExtraWords,
  ...drivingB1Words,
].map((word) => {
  const scene = sceneByWordId.get(word.id);
  return scene ? { ...word, scene } : word;
});
