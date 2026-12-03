import type { Word } from '../../types/word';
import { a1Words } from './a1';
import { a2Words } from './a2';
import { b1Words } from './b1';
import { sceneByWordId } from './scenes';

export { SCENES, sceneWordIdLists } from './scenes';
export type { SceneDef } from './scenes';

/** Full starter vocabulary, ordered A1 -> A2 -> B1, tagged with each word's primary scene. */
export const words: Word[] = [...a1Words, ...a2Words, ...b1Words].map((word) => {
  const scene = sceneByWordId.get(word.id);
  return scene ? { ...word, scene } : word;
});
