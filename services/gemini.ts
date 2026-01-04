import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini Client
// Assumption: process.env.API_KEY is available as per instructions.
// In a real app, we would handle missing keys more gracefully in the UI.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export interface GeminiImageAnalysis {
  title: string;
  description: string;
  tags: string[];
}

export const analyzeImageWithGemini = async (base64Data: string, mimeType: string = 'image/jpeg'): Promise<GeminiImageAnalysis> => {
  if (!process.env.API_KEY) {
    console.warn("No API Key found for Gemini. Returning mock data.");
    return {
      title: "AI Analysis Unavailable",
      description: "Please configure your API Key to use Gemini AI features.",
      tags: ["mock", "no-api-key"]
    };
  }

  try {
    const modelId = "gemini-3-flash-preview"; 
    
    const prompt = "Analyze this image. Provide a catchy short title, a concise description (max 2 sentences), and 3-5 relevant tags.";

    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data
            }
          },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            tags: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["title", "description", "tags"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text from Gemini");

    return JSON.parse(text) as GeminiImageAnalysis;

  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    return {
      title: "Untitled Image",
      description: "Could not analyze image.",
      tags: ["error"]
    };
  }
};
