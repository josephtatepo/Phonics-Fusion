import { useCallback, useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";

export function usePhonicsAudio() {
  const { language } = useLanguage();
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    // Load voices
    const updateVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };
    
    updateVoices();
    window.speechSynthesis.onvoiceschanged = updateVoices;
    
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const playSound = useCallback((sound: string, letter: string) => {
    // Cancel any playing speech
    window.speechSynthesis.cancel();

    // Create utterance
    // We prefer the phonetic "sound" field (e.g., "Ah") over just the letter name ("A")
    // But for French, we might want to check if the sound mapping differs
    const textToSpeak = sound; 
    
    const utterance = new SpeechSynthesisUtterance(textToSpeak);

    // Voice Selection Strategy
    // 1. "East/Southern Africa" -> en-ZA (South Africa)
    // 2. "French" -> fr-FR or fr-CA
    // 3. Fallback -> en-US or any female voice
    
    let preferredVoice: SpeechSynthesisVoice | undefined;

    if (language === 'fr') {
      preferredVoice = voices.find(v => v.lang.startsWith('fr') && v.name.includes('Female')) ||
                       voices.find(v => v.lang.startsWith('fr'));
    } else {
      // English: Try South African first (en-ZA)
      preferredVoice = voices.find(v => v.lang === 'en-ZA' && (v.name.includes('Female') || v.name.includes('Google'))) ||
                       voices.find(v => v.lang === 'en-ZA') ||
                       voices.find(v => v.lang === 'en-GB' && v.name.includes('Female')) ||
                       voices.find(v => v.lang.startsWith('en'));
    }

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    // Tuning for "Soft" and "Phonics"
    utterance.rate = 0.8; // Slower for teaching
    utterance.pitch = 1.1; // Slightly higher often sounds clearer/softer for kids apps
    utterance.volume = 0.6; // Reduced volume for a softer experience

    window.speechSynthesis.speak(utterance);
    
    // Debugging (visible in console)
    console.log(`Playing: "${textToSpeak}" using voice: ${preferredVoice?.name || 'Default'}`);

  }, [language, voices]);

  return { playSound };
}
