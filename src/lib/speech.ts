import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import * as Speech from 'expo-speech';

export const PT_LOCALE = 'pt-PT';

/** Study defaults: slightly under native clip speed so lemmas are easier to catch. */
export type SpeechRate = 1 | 0.9 | 0.7;

/** Default study pace (pitch-preserving time-stretch of the bundled clip). */
export const DEFAULT_SPEECH_RATE: SpeechRate = 0.9;

let player: AudioPlayer | undefined;
let audioMode: Promise<void> | undefined;
let request = 0;
let usingVoice = false;

function releasePlayer() {
  if (!player) return;
  try {
    player.pause();
    player.remove();
  } catch {
    // Already released.
  }
  player = undefined;
}

function speakWithSystemVoice(text: string, rate: SpeechRate) {
  usingVoice = true;
  Speech.speak(text, { language: PT_LOCALE, rate });
}

/**
 * Plays the bundled pt-PT clip when there is one (rate via playbackRate, pitch preserved),
 * otherwise falls back to the system text-to-speech voice.
 */
export async function speakPortuguese(text: string, rate: SpeechRate = DEFAULT_SPEECH_RATE, clip?: number) {
  stopSpeaking();
  const id = request;
  if (clip === undefined) {
    speakWithSystemVoice(text, rate);
    return;
  }
  audioMode ??= setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'doNotMix' }).catch(() => {
    audioMode = undefined;
  });
  await audioMode;
  if (id !== request) return;
  try {
    const next = createAudioPlayer(clip);
    player = next;
    // Keep the 1x reference free of real-time time stretching.
    if (rate !== 1) {
      next.shouldCorrectPitch = true;
      next.setPlaybackRate(rate, 'high');
    }
    next.play();
  } catch {
    releasePlayer();
    speakWithSystemVoice(text, rate);
  }
}

export function stopSpeaking() {
  request++;
  if (usingVoice) {
    usingVoice = false;
    void Speech.stop().catch(() => {});
  }
  releasePlayer();
}
