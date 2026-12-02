# Portuguese Word Card · 葡语单词卡

Flashcard app for learning European Portuguese (pt-PT) vocabulary. UI and word meanings are mixed Simplified Chinese + English. Built with React Native + Expo (TypeScript) and Expo Router.

Status: study UI v0. Home -> **开始学习** opens a 20-card flashcard session drawn at random from the starter vocabulary (~850 pt-PT words, CEFR A1–B1): tap to flip, pt-PT pronunciation at 1.0x / 0.75x (`expo-speech`), and two-button grading (不认识 / 认识). 不认识 cards return to the end of the queue. Progress is in-memory only (no SRS/SQLite yet); Anki-style grading comes later.

## Run

Requires Node 20+ and npm.

```bash
npm install
npx expo start
```

Then:

- **Android**: press `a` in the terminal (emulator or USB device), or scan the QR code with Expo Go.
- **iOS**: press `i` (macOS + Xcode simulator), or scan the QR code with the Camera app / Expo Go on an iPhone.
- **Web** (optional): press `w`.

Shortcuts: `npm run android`, `npm run ios`, `npm run web`.

Checks: `npm run typecheck`, `npm run lint`, `npm run validate:words` (vocabulary data sanity checks).

## Structure

```
src/
  app/          Expo Router routes (thin; one file per screen)
  screens/      Screen implementations
  components/   Shared UI components (flash card, grade + pronunciation buttons)
  lib/          Speech wrapper, study-session queue logic, display helpers
  data/words/   Starter vocabulary by CEFR level (a1.ts, a2.ts, b1.ts) + compact entry helpers
  types/        TypeScript types (Word, Grade)
assets/         Icons and splash images
```

## Vocabulary data

Words live in `src/data/words/{a1,a2,b1}.ts` as compact tuples (`[pt, 中文, English, example]`, nouns also carry `o`/`a`) expanded by `helpers.ts` into `Word` objects. The locale is European Portuguese (pt-PT): `comboio`, `autocarro`, `telemóvel`, `pequeno-almoço`, `casa de banho`, post-verbal clitics (`dá-me`), `estar a + infinitive`, AO90 spelling. CEFR levels are approximate groupings. `npm run validate:words` checks for duplicate ids, missing fields/examples, nouns without articles and a few Brazilian-only forms.
