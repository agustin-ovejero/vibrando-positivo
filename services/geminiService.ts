
import { GoogleGenAI } from "@google/genai";

export const generateDailyAffirmation = async (mood: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Genera una frase de afirmación positiva y motivadora en español para alguien que se siente "${mood}". La frase debe ser corta, elegante y estar alineada con la marca "Vibrando Positivo" (bienestar, espiritualidad, crecimiento). No uses hashtags ni emojis.`,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });

    return response.text || "Hoy es un gran día para vibrar alto y confiar en el proceso.";
  } catch (error) {
    console.error("Error generating affirmation:", error);
    return "Confía en tu luz interior, el universo conspira a tu favor.";
  }
};
