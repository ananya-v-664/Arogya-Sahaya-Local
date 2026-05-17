import { GoogleGenAI } from "@google/genai";

const AI_KEY = process.env.GEMINI_API_KEY;

let ai: GoogleGenAI | null = null;

export function getGemini() {
  if (!ai && AI_KEY) {
    ai = new GoogleGenAI({ apiKey: AI_KEY });
  }
  return ai;
}

export async function simplifyPrescription(text: string) {
  const gemini = getGemini();
  if (!gemini) return "AI Assistant is not available at the moment.";

  try {
    const response = await gemini.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a helpful local health assistant called Arogya-Sahaya. 
      Simplify the following medical text for an elderly patient who might not understand complex terms. 
      Use simple language, bold key actions, and keep it very brief.
      
      Text: ${text}`,
    });
    return response.text;
  } catch (err) {
    console.error("Gemini Error:", err);
    return "Error simplifying text.";
  }
}
