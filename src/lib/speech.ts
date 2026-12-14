import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import * as Speech from 'expo-speech';

export const PT_LOCALE = 'pt-PT';

export type SpeechRate = 1.0 | 0.75;

let player: AudioPlayer | undefined;
let audioModeReady = false;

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
  Speech.speak(text, { language: PT_LOCALE, rate });
}

/**
 * Plays the bundled pt-PT clip when there is one (rate via playbackRate, pitch preserved),
 * otherwise falls back to the system text-to-speech voice.
 */
export function speakPortuguese(text: string, rate: SpeechRate = 1.0, clip?: number) {
  stopSpeaking();
  if (clip === undefined) {
    speakWithSystemVoice(text, rate);
    return;
  }
  try {
    if (!audioModeReady) {
      audioModeReady = true;
      // Pause other apps while a clip plays so soft consonants are not masked.
      setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'doNotMix' }).catch(() => {});
    }
    const next = createAudioPlayer(clip);
    next.volume = 1.0;
    next.shouldCorrectPitch = true;
    next.setPlaybackRate(rate, 'high');
    player = next;
    next.play();
  } catch {
    releasePlayer();
    speakWithSystemVoice(text, rate);
  }
}

export function stopSpeaking() {
  Speech.stop();
  releasePlayer();
}
