import { useEffect, useState } from 'react';

const isAustralian = (v: SpeechSynthesisVoice) => v.lang.replace('_', '-') === 'en-AU';

/** Speaks each line in turn, replacing anything already being said. Call from a tap. */
export function speak(...lines: string[]) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const voice = speechSynthesis.getVoices().find(isAustralian);
  for (const line of lines) {
    const utterance = new SpeechSynthesisUtterance(line);
    utterance.lang = 'en-AU';
    if (voice) utterance.voice = voice;
    utterance.rate = 0.85;
    speechSynthesis.speak(utterance);
  }
}

/** True once we are confident there is no Australian voice. */
export function useNoAustralianVoice(): boolean {
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setMissing(true);
      return;
    }
    const check = () => {
      const voices = speechSynthesis.getVoices();
      if (voices.length) setMissing(!voices.some(isAustralian));
    };
    check();
    speechSynthesis.addEventListener('voiceschanged', check);
    // Safari does not always announce that the voices have loaded.
    const timer = setTimeout(check, 1500);
    return () => {
      speechSynthesis.removeEventListener('voiceschanged', check);
      clearTimeout(timer);
    };
  }, []);
  return missing;
}
