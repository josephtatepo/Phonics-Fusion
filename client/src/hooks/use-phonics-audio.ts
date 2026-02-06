import { useCallback, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n";

export function usePhonicsAudio() {
  const { language } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cacheRef = useRef<Map<string, string>>(new Map());

  const playSound = useCallback(async (sound: string, cardId: string) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    const cacheKey = `${cardId}-${language}`;

    if (cacheRef.current.has(cacheKey)) {
      const cached = cacheRef.current.get(cacheKey)!;
      const audio = new Audio(`data:audio/mpeg;base64,${cached}`);
      audio.volume = 0.6;
      audioRef.current = audio;
      audio.play().catch(console.error);
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/audio/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cardId, sound, language }),
      });

      if (!res.ok) {
        console.warn("ElevenLabs unavailable, falling back to browser TTS");
        fallbackBrowserTTS(sound, language);
        return;
      }

      const data = await res.json();
      const base64 = data.audio;

      cacheRef.current.set(cacheKey, base64);

      const audio = new Audio(`data:audio/mpeg;base64,${base64}`);
      audio.volume = 0.6;
      audioRef.current = audio;
      audio.play().catch(console.error);
    } catch (err) {
      console.warn("Audio fetch failed, falling back to browser TTS", err);
      fallbackBrowserTTS(sound, language);
    } finally {
      setIsLoading(false);
    }
  }, [language]);

  return { playSound, isLoading };
}

function fallbackBrowserTTS(sound: string, language: string) {
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(sound);
  const voices = window.speechSynthesis.getVoices();

  let voice: SpeechSynthesisVoice | undefined;
  if (language === "fr") {
    voice = voices.find(v => v.lang.startsWith("fr"));
  } else {
    voice = voices.find(v => v.lang === "en-ZA") ||
            voices.find(v => v.lang.startsWith("en"));
  }

  if (voice) utterance.voice = voice;
  utterance.rate = 0.8;
  utterance.pitch = 1.1;
  utterance.volume = 0.6;
  window.speechSynthesis.speak(utterance);
}
