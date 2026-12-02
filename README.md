# Portuguese Word Card · 葡语单词卡

Flashcard app for learning European Portuguese (pt-PT) vocabulary. UI and word meanings are mixed Simplified Chinese + English. Built with React Native + Expo (TypeScript) and Expo Router.

Status: foundation scaffold. The home screen is a placeholder; study mode is coming next. v1 grading will be two buttons (不认识 / 认识); Anki-style grading comes later.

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

Checks: `npm run typecheck`, `npm run lint`.

## Structure

```
src/
  app/          Expo Router routes (thin; one file per screen)
  screens/      Screen implementations
  components/   Shared UI components
  data/         Vocabulary data (currently a 4-word sample only)
  types/        TypeScript types (Word, Grade)
assets/         Icons and splash images
```
