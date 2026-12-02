import * as Speech from 'expo-speech';

export const PT_LOCALE = 'pt-PT';

export type SpeechRate = 1.0 | 0.75;

export function speakPortuguese(text: string, rate: SpeechRate = 1.0) {
  Speech.stop();
  Speech.speak(text, { language: PT_LOCALE, rate });
}

export function stopSpeaking() {
  Speech.stop();
}
