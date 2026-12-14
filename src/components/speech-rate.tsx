import { createContext, useContext, useState, type ReactNode } from 'react';

import { DEFAULT_SPEECH_RATE, type SpeechRate } from '@/lib/speech';

const SpeechRateContext = createContext<{
  rate: SpeechRate;
  setRate: (rate: SpeechRate) => void;
} | null>(null);

export function SpeechRateProvider({ children }: { children: ReactNode }) {
  const [rate, setRate] = useState<SpeechRate>(DEFAULT_SPEECH_RATE);
  return <SpeechRateContext.Provider value={{ rate, setRate }}>{children}</SpeechRateContext.Provider>;
}

export function useSpeechRate() {
  const selection = useContext(SpeechRateContext);
  if (!selection) throw new Error('useSpeechRate requires SpeechRateProvider');
  return selection;
}
