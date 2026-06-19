import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

app.use(express.json());

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Endpoint for real-time location inference via Gemini API (NLP + Toponym Resolution)
app.post("/api/infer-location", async (req, res) => {
  try {
    const { tweetText, profileLocation, timezone, website, friends } = req.body;

    if (!tweetText) {
      return res.status(400).json({ error: "Tweet text is required." });
    }

    const prompt = `You are an expert system built for analyzing Twitter geo-localization and spatial intelligence, replicating the state-of-the-art techniques surveyed in 'A survey of location inference techniques on Twitter' (Ajao et al.). Your goal is to run a simulation demonstrating NLP toponym resolution, gazetteer cross-referencing, and probabilistic machine learning inference on the provided tweet and account details.

Analyze the following input details:
- Tweet Message: "${tweetText}"
- User Profile Location Field (optional): "${profileLocation || "N/A"}"
- User Account Timezone (optional): "${timezone || "N/A"}"
- User Account Website URL (optional): "${website || "N/A"}"
- Friends list or mentions network (optional): "${friends || "N/A"}"

Determine:
1. Spatial indicators present (e.g. mentions in text, timezone clues, friend locations, website domains).
2. Location entities found in the text (Named Entity Recognition), what they resolve to (Toponym Resolution / disambiguation), and their coordinates.
3. Inferred Home Residence of the user (where they actually live, looking at profile, friends network, and dialect keywords).
4. Inferred Tweeting Location (where they actually posted from, taking context, geotags, or post clocks).
5. Methodological breakdown: how Natural Language Processing (NER, part-of-speech), Gazetteers (USGS, GeoNames checks), or Machine Learning (probabilistic word distribution, Naive Bayes weights) apply to this specific input.

Please respond with a valid JSON response strictly matching this scheme:
{
  "entities": [
    {
      "text": "Location term",
      "type": "LOCATION" or "PERSON" or "ORGANIZATION" or "OTHER",
      "resolvedTo": "Disambiguated place name (e.g., Tokyo, Japan instead of just Tokyo)",
      "coordinates": { "lat": 35.6762, "lng": 139.6503 },
      "reasoning": "How NER and toponym resolution arrived at this."
    }
  ],
  "inferredHome": {
    "locationName": "Inferred City, Country",
    "coordinates": { "lat": Number, "lng": Number },
    "confidence": Number (float between 0.0 any 1.0),
    "detectedFrom": "profile_location" or "website_domain" or "social_network" or "tweet_content" or "default",
    "reasoning": "Comprehensive explanation of how we inferred their home residence using the indicators."
  },
  "inferredTweetLocation": {
    "locationName": "Inferred City, Country",
    "coordinates": { "lat": Number, "lng": Number },
    "confidence": Number (float between 0.0 and 1.0),
    "detectedFrom": "geotag" or "tweet_content" or "timezone" or "default",
    "reasoning": "Detailed explanation of where they sent the tweet from (could match mentions, geotag, or timezone clues, or fallback to home)."
  },
  "spatialIndicatorsFound": [
    {
      "indicatorType": "Location Mentions in Tweet Text" or "Friends' Network" or "Location Field" or "Website IP Address" or "Geotags" or "URL Links" or "Time Zones",
      "value": "Original value found",
      "derivedLocation": "What location it points to",
      "reliability": "High" or "Medium" or "Low"
    }
  ],
  "methodAnalysis": {
    "nlp": {
      "fScore": Number (0.0 to 1.0, estimate for text based entity recognition),
      "detail": "How standard NLP parser tags this tweet (errors, abbreviations used, lexical noise like emoticons or slang)."
    },
    "gazetteer": {
      "matchFound": Boolean,
      "matchedDb": "GeoNames" or "USGS" or "TIGER" or "None",
      "detail": "Cross-reference check of extracted names. Explain any mismatch, abbreviations (like 'NY'), or toponym conflicts (like 'Washington')."
    },
    "machineLearning": {
      "probabilityDistribution": "e.g. P(Location | LocalWords)",
      "detail": "Probabilistic analysis (e.g. 'local words' like 'hella' -> San Francisco, 'pop' -> US Midwest, or timezone clock probability)."
    }
  }
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["entities", "inferredHome", "inferredTweetLocation", "spatialIndicatorsFound", "methodAnalysis"],
          properties: {
            entities: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["text", "type", "resolvedTo", "coordinates", "reasoning"],
                properties: {
                  text: { type: Type.STRING },
                  type: { type: Type.STRING },
                  resolvedTo: { type: Type.STRING },
                  coordinates: {
                    type: Type.OBJECT,
                    required: ["lat", "lng"],
                    properties: {
                      lat: { type: Type.NUMBER },
                      lng: { type: Type.NUMBER }
                    }
                  },
                  reasoning: { type: Type.STRING }
                }
              }
            },
            inferredHome: {
              type: Type.OBJECT,
              required: ["locationName", "coordinates", "confidence", "detectedFrom", "reasoning"],
              properties: {
                locationName: { type: Type.STRING },
                coordinates: {
                  type: Type.OBJECT,
                  required: ["lat", "lng"],
                  properties: {
                    lat: { type: Type.NUMBER },
                    lng: { type: Type.NUMBER }
                  }
                },
                confidence: { type: Type.NUMBER },
                detectedFrom: { type: Type.STRING },
                reasoning: { type: Type.STRING }
              }
            },
            inferredTweetLocation: {
              type: Type.OBJECT,
              required: ["locationName", "coordinates", "confidence", "detectedFrom", "reasoning"],
              properties: {
                locationName: { type: Type.STRING },
                coordinates: {
                  type: Type.OBJECT,
                  required: ["lat", "lng"],
                  properties: {
                    lat: { type: Type.NUMBER },
                    lng: { type: Type.NUMBER }
                  }
                },
                confidence: { type: Type.NUMBER },
                detectedFrom: { type: Type.STRING },
                reasoning: { type: Type.STRING }
              }
            },
            spatialIndicatorsFound: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["indicatorType", "value", "derivedLocation", "reliability"],
                properties: {
                  indicatorType: { type: Type.STRING },
                  value: { type: Type.STRING },
                  derivedLocation: { type: Type.STRING },
                  reliability: { type: Type.STRING }
                }
              }
            },
            methodAnalysis: {
              type: Type.OBJECT,
              required: ["nlp", "gazetteer", "machineLearning"],
              properties: {
                nlp: {
                  type: Type.OBJECT,
                  required: ["fScore", "detail"],
                  properties: {
                    fScore: { type: Type.NUMBER },
                    detail: { type: Type.STRING }
                  }
                },
                gazetteer: {
                  type: Type.OBJECT,
                  required: ["matchFound", "matchedDb", "detail"],
                  properties: {
                    matchFound: { type: Type.BOOLEAN },
                    matchedDb: { type: Type.STRING },
                    detail: { type: Type.STRING }
                  }
                },
                machineLearning: {
                  type: Type.OBJECT,
                  required: ["probabilityDistribution", "detail"],
                  properties: {
                    probabilityDistribution: { type: Type.STRING },
                    detail: { type: Type.STRING }
                  }
                }
              }
            }
          }
        }
      }
    });

    const parsedResult = JSON.parse(response.text || "{}");
    res.json(parsedResult);
  } catch (err: any) {
    console.error("Location Inference Error:", err);
    res.status(500).json({ error: err.message || "Failed to analyze location." });
  }
});

// Setup Vite development server or serve production build
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
  });
}

startServer();
