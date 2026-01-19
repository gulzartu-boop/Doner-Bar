
import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "../constants";
import { Language } from "../translations";

export const getFoodRecommendation = async (userPreference: string, lang: Language = 'ru') => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const menuSummary = MENU_ITEMS.map(item => `${item.name} (${item.category}): ${item.description}`).join('\n');
  const languagePrompt = lang === 'kg' ? 'Response MUST BE in Kyrgyz language.' : 'Response MUST BE in Russian language.';

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User asks: "${userPreference}". Based on our menu at Doner Bar, recommend 1-2 items. Be appetizing and friendly. ${languagePrompt}
      Menu:\n${menuSummary}`,
      config: {
        systemInstruction: "You are 'Chef Doner Bar', a friendly AI assistant for a popular fast-food stand at Dordoi Market. Keep answers short, punchy, and enticing. Use emojis. If the user asks for a photo or to see a burger, suggest that you can generate an AI version. If the user asks in Kyrgyz, answer in Kyrgyz. If in Russian, answer in Russian.",
        temperature: 0.7,
      },
    });

    return { text: response.text };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: lang === 'kg' ? "Биздин легендарлуу Кинг Бургерди байкап көрүүнү сунуштайм! 🍔" : "Я рекомендую попробовать наш легендарный Кинг Бургер! 🍔" };
  }
};

export const generateFoodImage = async (prompt: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A high-end, appetizing professional studio food photography of a juicy burger on a solid deep red background. Close up shot, soft lighting, vibrant colors. Description: ${prompt}` }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Generation Error:", error);
    return null;
  }
};
