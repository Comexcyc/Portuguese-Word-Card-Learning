import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import * as Speech from 'expo-speech';
import { Alert, Platform } from 'react-native';

export const PT_LOCALE = 'pt-PT';

/** Study defaults: slightly under native clip speed so lemmas are easier to catch. */
export type SpeechRate = 1 | 0.9 | 0.7;

/** Default study pace (pitch-preserving time-stretch of the bundled clip). */
export const DEFAULT_SPEECH_RATE: SpeechRate = 0.9;

let player: AudioPlayer | undefined;
let audioMode: Promise<void> | undefined;
let request = 0;
let usingVoice = false;
let joana: string | undefined;
let stopping = Promise.resolve();

async function findJoana() {
  if (joana) return joana;
  const voices = await Speech.getAvailableVoicesAsync();
  const matches = voices.filter(
    (v) => v.language.replace('_', '-').toLowerCase() === 'pt-pt' &&
      /\bjoana\b/i.test(v.name + ' ' + v.identifier),
  );
  joana = (matches.find((v) => v.quality === 'Enhanced') ?? matches[0])?.identifier;
  return joana;
}

function voiceUnavailable() {
  joana = undefined;
  Alert.alert(
    '无法使用葡萄牙女声 Joana',
    '请在 iPhone 设置的辅助功能中找到朗读声音，选择葡萄牙语（葡萄牙），下载 Joana 后再试。',
  );
}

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
 * iOS uses the same local speaker for every word, example and inflection.
 * Other platforms retain the offline recordings and system fallback.
 */
export async function speakPortuguese(text: string, rate: SpeechRate = DEFAULT_SPEECH_RATE, clip?: number) {
  stopSpeaking();
  const id = request;
  if (Platform.OS !== 'ios' && clip === undefined) {
    speakWithSystemVoice(text, rate);
    return;
  }
  audioMode ??= setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'doNotMix' }).catch(() => {
    audioMode = undefined;
  });
  if (Platform.OS === 'ios') {
    const [voice] = await Promise.all([findJoana().catch(() => undefined), audioMode, stopping]);
    if (id !== request) return;
    if (!voice) return voiceUnavailable();
    usingVoice = true;
    Speech.speak(text, {
      language: PT_LOCALE,
      voice,
      rate,
      useApplicationAudioSession: true,
      onError: () => {
        if (id === request) voiceUnavailable();
      },
    });
    return;
  }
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
    stopping = Speech.stop().catch(() => {});
  }
  releasePlayer();
}
