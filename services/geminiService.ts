
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCoffeeRecommendation = async (mood: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a helpful barista assistant for F&F Coffee Shop. A customer says their current mood is: "${mood}". 
      Suggest one coffee drink and one pastry from a standard gourmet menu that fits this mood. 
      Be warm, poetic, and concise (under 50 words).`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text || "I recommend our classic Latte and a buttery Croissant. It's the perfect companion for any mood!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Our Barista is busy steaming milk! Try our signature blend.";
  }
};
