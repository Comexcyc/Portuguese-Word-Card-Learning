import type { Word } from '../../types/word';
import { a1Words } from './a1';
import { a2Words } from './a2';
import { b1Words } from './b1';

/** Full starter vocabulary, ordered A1 -> A2 -> B1. */
export const words: Word[] = [...a1Words, ...a2Words, ...b1Words];
