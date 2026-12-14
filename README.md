# Portuguese Word Card · 葡语单词卡

Flashcard app for learning European Portuguese (pt-PT) vocabulary. UI and word meanings are mixed Simplified Chinese + English. Built with React Native + Expo (TypeScript) and Expo Router.

Status: study UI v0 with an azulejo / pastel de nata visual theme (see **Visual theme** below). Home -> pick a **scene deck** (超市, 饭店/餐厅, 出行旅行, ... or 全部混合) -> **开始学习** opens a 20-card flashcard session built from that deck of the starter vocabulary (~1,550 pt-PT words, CEFR A1–B1): tap to flip, pre-recorded pt-PT pronunciation of the word and example sentence at **0.9x / 0.7x** (bundled MP3s played with `expo-audio`; `expo-speech` system TTS only as a fallback, see **Pronunciation audio**), and four-level grading (完全不会 / 有点印象 / 比较熟 / 很熟). The card back shows the pt-PT example sentence with its Chinese and English translation underneath. 完全不会 cards return to the end of the queue. Progress is saved offline in on-device SQLite with a simple review schedule (see **Progress & review schedule**).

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

Checks: `npm run typecheck`, `npm run lint`, `npm test` (review-schedule, session-picking and audio-coverage unit tests), `npm run validate:words` (vocabulary data sanity checks).

## Android APK (安装到安卓手机)

Build an installable APK with [EAS Build](https://docs.expo.dev/build/introduction/) so the app runs standalone on your phone (no Expo Go, no USB debugging, no Android Studio). Config: `eas.json` (profile `preview` = internal-distribution **APK**), `app.json` (`android.package` = `com.comexcyc.portuguesewordcard`, `version` 1.0.0). Needs a free [Expo account](https://expo.dev/signup); no secrets are stored in this repo. 需要一个免费 Expo 账号；仓库里不含任何密钥/令牌。

1. Install deps and EAS CLI 安装依赖和 EAS CLI:

   ```bash
   npm install
   npm install -g eas-cli      # or prefix every command below with: npx eas-cli
   ```

2. Log in to Expo 登录 Expo 账号 (interactive, enter your own username/password in the terminal):

   ```bash
   eas login
   ```

3. Link the project to your Expo account (first time only; creates the project on expo.dev and writes `extra.eas.projectId` into `app.json` — commit that change if you like) 首次关联项目:

   ```bash
   eas init
   ```

   `eas build:configure` is only needed if `eas.json` is missing; it already exists here.

4. Build the APK in the cloud 云端构建 APK (~10–20 min, free tier may queue):

   ```bash
   eas build -p android --profile preview
   ```

   On the first Android build EAS asks whether to generate a keystore — answer **Yes** (it is stored on Expo's servers; do not commit `*.jks`).

5. Install on the phone 安装到手机:
   - When the build finishes, the terminal prints a build page URL + a QR code. Open that page (or <https://expo.dev> -> your project -> **Builds**) **on the phone** and tap **Install** / download the `.apk`; or scan the QR code with the phone camera. You can also download the `.apk` on a computer and send it to the phone.
   - Open the downloaded file. Android will ask to **allow installing unknown apps** for the browser / file manager you used (设置 → 安全 / 应用 → 安装未知应用) — allow it, then tap Install. Tap **Open**.
   - Progress is stored in on-device SQLite; installing an update with the same package name and keystore keeps it, uninstalling the app clears it.

Re-build after changing code: run step 4 again (bump `version` in `app.json` for releases; `versionCode` is auto-managed by EAS remotely). `--profile production` (default AAB) is only for Play Store submission.

Optional, local build without Expo's cloud (needs JDK 17 + Android SDK, installs via USB or `adb`): `npx expo run:android --variant release` builds and installs a standalone APK from the generated `android/` folder (git-ignored). Not needed for the EAS flow above.

## Visual theme

Tokens live in `src/theme.ts` (colors, fonts, radii). Cultural accents are inline SVG (`src/components/art.tsx`, via `react-native-svg`), so there are no photo assets:

- **Azulejo**: cobalt-on-white tile pattern on the home/summary hero, a tile strip under the study header, and a tile band on top of each flash card.
- **Pastel de nata**: smiling custard-tart mascot on home and the session summary; custard-yellow accents (CEFR/POS tags, stats, example sentence rule).
- **Sardinha / ocean**: a little sardine swims along the study progress bar; starfish and sardines decorate the heroes, with a soft wave edge.
- Fonts: Fredoka (display) + Nunito (body) via `@expo-google-fonts`; light theme only.

## Structure

```
src/
  app/          Expo Router routes (thin; one file per screen)
  screens/      Screen implementations
  components/   Shared UI components (flash card, grade + pronunciation buttons, progress track, SVG art)
  theme.ts      Color, font and radius tokens
  lib/          Audio playback (bundled clips + TTS fallback, `speech.ts`), clip lookup, study-session queue + due/new picking, SRS schedule (`srs.ts`), SQLite progress store, deck selection, display helpers
  data/word-emoji.ts   Memory-cue emoji per word id (card-back visuals)
  data/audio-clips.ts  GENERATED word id -> bundled clip map (see Pronunciation audio)
  data/words/   Starter vocabulary by CEFR level (a1.ts, a2.ts, b1.ts), compact entry helpers, scenes.ts (scene decks)
  types/        TypeScript types (Word, Grade, Progress)
assets/         Icons and splash images
  audio/        GENERATED pt-PT clips: words/<id>.mp3, examples/<id>.mp3, manifest.json
scripts/audio/  Offline clip generator (Piper + ffmpeg)
```

## Pronunciation audio

The Android system TTS voice for pt-PT does not sound like the iPhone one, so every card ships with **pre-recorded European Portuguese audio**. It is fully offline and needs no API keys or network at runtime.

- **Coverage**: 1,548 / 1,548 words (the front-of-card text, i.e. the lemma with its article for nouns, e.g. "a casa") and 1,548 / 1,548 example sentences. Clips are stored by word id: `assets/audio/words/<id>.mp3`, `assets/audio/examples/<id>.mp3`.
- **Size**: 43.6 MB total (mono 22.05 kHz MP3 at 96 kbps). MP3 does not compress further, so the APK grows by about that amount. Previous 24 kbps pack was 10.2 MB (~4.3×); the higher bitrate keeps consonants audible on phone speakers.
- **Playback**: `src/lib/speech.ts` plays a clip with `expo-audio` (`createAudioPlayer`) at full volume; audio mode uses `doNotMix` so other apps duck/pause. Study buttons use **0.9x (学习语速)** by default and **0.7x (更慢)**, both via pitch-preserving `playbackRate` (native 1.0x felt too fast for study). The word and example speak buttons in `components/flash-card.tsx` look the clip up by word id (`lib/audio-clips.ts`). If a word has no clip (or playback throws) it falls back to the system voice via `expo-speech` (`pt-PT`, same rates).
- **Voice**: [Piper](https://github.com/OHF-Voice/piper1-gpl) `pt_PT-tugão-medium` (single speaker, trained on a CC0 dataset; model from [rhasspy/piper-voices](https://huggingface.co/rhasspy/piper-voices/tree/main/pt/pt_PT/tug%C3%A3o/medium), sha256 `f90d87ef…451219`, 63 MB, downloaded once into `.cache/piper/`, git-ignored). Phonemes come from the espeak-ng voice `pt`, which is European Portuguese. Only this pt-PT Piper voice exists (no `high` quality; Brazilian `pt_BR/*` voices are not used). Synthesis uses a slightly slower `length_scale` and lower `noise_scale` for clearer lemma edges. A few words may still sound slightly off; re-record or override those if you notice.
- **Encoding**: ffmpeg `libmp3lame`, mono, 22.05 kHz (native Piper rate), 96 kbps CBR; leading/trailing silence trimmed with a short pad; **warm speech EQ** (light low warmth + soft presence, mild de-ess — no bright high-shelf); `loudnorm` to about -16 LUFS. Dialogue dashes (`—`) in examples are replaced by spaces before synthesis.

### Regenerate

Needs Python 3.9+, `ffmpeg` (with libmp3lame), Node (already required by the app) and network access for the first voice download.

```bash
pip install -r scripts/audio/requirements.txt      # piper-tts==1.8.0
npm run audio:generate                              # or: python3 scripts/audio/generate_audio.py
```

It reads the vocabulary from `src/data/words` (`scripts/audio/export-words.mjs`), records only new or changed words/examples (input hashes are kept in `assets/audio/manifest.json`), deletes clips for removed words, and rewrites `src/data/audio-clips.ts`. A full run takes about four minutes on 4 cores. Options: `--force` (re-record everything), `--limit N` (smoke test, leaves manifest untouched), `--jobs N`. Change `RECIPE` in the script when changing voice or encoder settings so everything is re-recorded. After adding or editing words, run `npm run audio:generate`, then `npm test` (checks every word and example has a clip file and the manifest matches).

## Card-back visual cues

Flipping a card reveals a small memory scene above the meaning: 1-3 emoji in a sticker on a patterned panel (`components/word-visual.tsx`, picked by `lib/word-visual.ts`). Everything is bundled (emoji text + `react-native-svg`), so it works offline and in Expo Go.

- **Emoji**: every starter word has a hand-picked entry in `src/data/word-emoji.ts` (`id emoji [emoji [emoji]]`, Unicode 13 or older). Words missing from the table fall back to their scene emoji, then a part-of-speech default.
- **Visual family**: each scene deck has its own repeating SVG pattern and uses the deck's pastel tint + accent colour (restaurant = gingham checks, nature = waves, health = crosses, family = petals, ...). Words outside every scene use azulejo tiles tinted by part of speech.
- **Part of speech**: nouns sit still, verbs get speed lines and a tilt, adjectives get sparkles, adverbs and function words sit in a dashed sticker.
- Add or change a cue by editing one line in `word-emoji.ts`; `npm test` checks every word has a cue.

## Vocabulary data

Words live in `src/data/words/{a1,a2,b1}.ts` as compact tuples (`[pt, 中文, English, example, 例句中文, example English]`, nouns also carry `o`/`a`) expanded by `helpers.ts` into `Word` objects. The locale is European Portuguese (pt-PT): `comboio`, `autocarro`, `telemóvel`, `pequeno-almoço`, `casa de banho`, post-verbal clitics (`dá-me`), `estar a + infinitive`, AO90 spelling. CEFR levels are approximate groupings. `npm run validate:words` checks for duplicate ids, missing fields, missing examples or example translations (`exampleZh` / `exampleEn`), nouns without articles and a few Brazilian-only forms.

## Scene decks

`src/data/words/scenes.ts` defines 17 everyday scenes (问候寒暄, 家居生活, 超市, 饭店/餐厅, 逛街购物, 城市问路, 出行旅行, 职场工作, 学习语言, 身体健康, 自然天气, 时间日期, 数字颜色, 休闲娱乐, 手机网络, 情绪性格, 家人朋友) and maps word ids to exactly one primary scene (`Word.scene`). Words that do not fit a concrete scene (pronouns, connectors, abstract nouns, most adverbs...) stay in the **通用词汇** pool. `src/lib/decks.ts` builds the decks (全部混合, each scene, 通用词汇); the home screen selection is passed to `/study?deck=<id>`. Empty decks are disabled on the home screen (and show an empty state if opened by URL); decks smaller than a round study all their words in one round. `npm run validate:words` also checks scene ids exist, no word is in two scenes, tags match the lists, and every scene has at least 10 words.

## Progress & review schedule

Per-word progress lives in a local SQLite database (`progress.db`, table `user_progress`, `expo-sqlite`) — fully offline, no account or sync. Each grade is written immediately, so progress survives app restarts. If SQLite is unavailable (web), the app falls back to in-memory progress for that run.

Four-grade Leitner schedule with a light SM-2 ease factor (`src/lib/srs.ts`, grade labels in `src/lib/grades.ts`). Harder grades come back sooner, easier grades later:

| Grade (Anki) | Effect |
| :--- | :--- |
| 完全不会 (Again) | box -> 0, ease -0.2, due again in 10 minutes (the next round shows it first); repeats at the end of the current round |
| 有点印象 (Hard) | box stays (at least 1), next review after half the box interval, ease -0.15 |
| 比较熟 (Good) | box +1 (max 5), ease unchanged |
| 很熟 (Easy) | box +2 (max 5), ease +0.1 |

Box intervals are 1 -> 3 -> 7 -> 14 -> 30 days, scaled by ease/2.5 (min 1 day) and due from local midnight of that day. From box 0 (new or just missed) 有点印象 / 比较熟 / 很熟 give 1 / 3 / 7 days. Ease is kept between 1.3 and 3.0. Older saved rows with the previous two-button grades (`known` / `unknown`) are read as 比较熟 / 完全不会.

A study round (`pickSessionWords`, 20 cards) is drawn from the selected scene deck: **due reviews first** (most overdue first), then **new words** in deck order, and only if nothing else is left, not-yet-due words (soonest first) so a round is never empty. Within a round only 完全不会 cards repeat at the end of the queue. The home button shows `待复习 X · 新词 Y` for the selected deck.

### Verify in Expo Go

1. `npm install && npx expo start`, open on a phone with Expo Go (SQLite is bundled in Expo Go; use a device/simulator, not web).
2. Home: pick a deck (e.g. 饭店/餐厅). The button cue reads `新词 · 还没学过`. Start, flip, grade a few cards using all four buttons (完全不会 / 有点印象 / 比较熟 / 很熟).
3. Finish the round and go Home: the cue becomes `待复习 X · 新词 Y`. 完全不会 cards count as due after ~10 minutes; 有点印象 cards are due the next day, 比较熟 in 3 days and 很熟 in 7 days for new words (to test sooner, change the device date forward a day).
4. Swipe-kill Expo Go (or shake -> reload), reopen the same deck: words you graded 比较熟 / 很熟 no longer appear first; cue counts are unchanged.
5. To reset progress: clear Expo Go app data, or delete the app's `progress.db`.

Unit tests for the schedule and session picking: `npm test`.
