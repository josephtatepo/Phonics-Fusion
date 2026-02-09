import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { log } from "./index";

const ELEVENLABS_API_URL = "https://api.elevenlabs.io/v1";
const VOICE_EN = "Xb7hH8MSUJpSbSDYk0k2"; // Alice — British female, clear and calm
const VOICE_FR = "dYjOkSQBPiH2igolJfeH"; // Mademoiselle French — native French female

function getVoiceId(language: string): string {
  return language === "fr" ? VOICE_FR : VOICE_EN;
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post("/api/audio/generate", async (req, res) => {
    try {
      const { cardId, sound, language } = req.body;

      if (!cardId || !sound) {
        return res.status(400).json({ message: "cardId and sound are required" });
      }

      const lang = language || "en";
      const voiceId = getVoiceId(lang);

      const cached = await storage.getCachedAudio(cardId, lang, voiceId);
      if (cached) {
        log(`Cache hit for ${cardId} (${lang})`);
        return res.json({ audio: cached.audioBase64, cached: true });
      }

      const apiKey = process.env.ELEVENLABS_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ message: "ElevenLabs API key not configured" });
      }

      const flatText = sound.endsWith(".") ? sound : sound + ".";
      log(`Generating audio for "${flatText}" (${cardId}, ${lang}) via ElevenLabs`);

      const response = await fetch(`${ELEVENLABS_API_URL}/text-to-speech/${voiceId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "xi-api-key": apiKey,
          "Accept": "audio/mpeg",
        },
        body: JSON.stringify({
          text: flatText,
          model_id: "eleven_multilingual_v2",
          language_code: lang === "fr" ? "fr" : "en",
          voice_settings: {
            stability: 1.0,
            similarity_boost: 0.85,
            style: 0.0,
            use_speaker_boost: false,
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        log(`ElevenLabs error: ${response.status} ${errorText}`);
        return res.status(502).json({ message: "Failed to generate audio from ElevenLabs" });
      }

      const arrayBuffer = await response.arrayBuffer();
      const audioBase64 = Buffer.from(arrayBuffer).toString("base64");

      await storage.cacheAudio({
        cardId,
        language: lang,
        voiceId,
        audioBase64,
      });

      log(`Cached audio for ${cardId} (${lang}), size: ${audioBase64.length} bytes`);

      return res.json({ audio: audioBase64, cached: false });
    } catch (error: any) {
      log(`Audio generation error: ${error.message}`);
      return res.status(500).json({ message: "Internal server error" });
    }
  });

  app.post("/api/audio/pregenerate", async (req, res) => {
    try {
      const apiKey = process.env.ELEVENLABS_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ message: "ElevenLabs API key not configured" });
      }

      const { cards, clearCache } = req.body;

      if (!cards || !Array.isArray(cards)) {
        return res.status(400).json({ message: "cards array is required" });
      }

      if (clearCache) {
        await storage.clearAudioCache();
        log("Cleared audio cache for regeneration");
      }

      const results: { cardId: string; language: string; status: string }[] = [];
      let generated = 0;
      let cached = 0;
      let failed = 0;

      for (const card of cards) {
        const { cardId, sound, language } = card;
        const voiceId = getVoiceId(language || "en");

        const existing = await storage.getCachedAudio(cardId, language, voiceId);
        if (existing) {
          cached++;
          results.push({ cardId, language, status: "cached" });
          continue;
        }

        try {
          const flatText = sound.endsWith(".") ? sound : sound + ".";
          log(`Pre-generating: "${flatText}" (${cardId}, ${language})`);

          const response = await fetch(`${ELEVENLABS_API_URL}/text-to-speech/${voiceId}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "xi-api-key": apiKey,
              "Accept": "audio/mpeg",
            },
            body: JSON.stringify({
              text: flatText,
              model_id: "eleven_multilingual_v2",
              language_code: (language || "en") === "fr" ? "fr" : "en",
              voice_settings: {
                stability: 1.0,
                similarity_boost: 0.85,
                style: 0.0,
                use_speaker_boost: false,
              },
            }),
          });

          if (!response.ok) {
            const errorText = await response.text();
            log(`ElevenLabs error for ${cardId} (${language}): ${response.status} ${errorText}`);
            failed++;
            results.push({ cardId, language, status: "failed" });
            continue;
          }

          const arrayBuffer = await response.arrayBuffer();
          const audioBase64 = Buffer.from(arrayBuffer).toString("base64");

          await storage.cacheAudio({ cardId, language, voiceId, audioBase64 });
          generated++;
          results.push({ cardId, language, status: "generated" });

          await new Promise(resolve => setTimeout(resolve, 300));
        } catch (err: any) {
          log(`Pre-gen error for ${cardId} (${language}): ${err.message}`);
          failed++;
          results.push({ cardId, language, status: "failed" });
        }
      }

      log(`Pre-generation complete: ${generated} generated, ${cached} cached, ${failed} failed`);
      return res.json({ generated, cached, failed, total: cards.length, results });
    } catch (error: any) {
      log(`Pre-generation error: ${error.message}`);
      return res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}
