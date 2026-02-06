import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { log } from "./index";

const ELEVENLABS_API_URL = "https://api.elevenlabs.io/v1";
const DEFAULT_VOICE_ID = "JMbCR4ujfEfGaawA1YtC"; // Toluwalope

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

      const voiceId = DEFAULT_VOICE_ID;
      const lang = language || "en";

      const cached = await storage.getCachedAudio(cardId, lang, voiceId);
      if (cached) {
        log(`Cache hit for ${cardId} (${lang})`);
        return res.json({ audio: cached.audioBase64, cached: true });
      }

      const apiKey = process.env.ELEVENLABS_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ message: "ElevenLabs API key not configured" });
      }

      log(`Generating audio for "${sound}" (${cardId}, ${lang}) via ElevenLabs`);

      const response = await fetch(`${ELEVENLABS_API_URL}/text-to-speech/${voiceId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "xi-api-key": apiKey,
          "Accept": "audio/mpeg",
        },
        body: JSON.stringify({
          text: sound,
          model_id: "eleven_multilingual_v2",
          voice_settings: {
            stability: 0.75,
            similarity_boost: 0.85,
            style: 0.4,
            use_speaker_boost: true,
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

  return httpServer;
}
