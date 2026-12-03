// Prints the clips to record as JSON: [{ id, wordText, exampleText? }]. wordText mirrors frontText() in src/lib/word-display.ts.
import { loadWordData } from '../load-words.mjs';

const { words } = await loadWordData();
const clips = words.map((w) => ({
  id: w.id,
  wordText: w.article ? `${w.article} ${w.pt}` : w.pt,
  ...(w.example ? { exampleText: w.example } : {}),
}));
process.stdout.write(JSON.stringify(clips));
