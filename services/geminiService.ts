import { GoogleGenAI, Type } from "@google/genai";
import { Quote } from "../types";

const FALLBACK_QUOTE: Quote = {
  text: "Чувства приходят и уходят, как облака в ветреном небе. Сознательное дыхание — мой якорь.",
  author: "Тит Нат Хан",
};

export const getDailyQuote = async (): Promise<Quote> => {
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    console.warn("API Key not found, using fallback quote.");
    return FALLBACK_QUOTE;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a short, calming, and therapeutic quote for someone dealing with anxiety, based on ACT or CBT principles. Return valid JSON.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING, description: "The quote text in Russian language" },
            author: { type: Type.STRING, description: "The author of the quote" }
          },
          required: ["text", "author"]
        }
      }
    });

    if (response.text) {
      const data = JSON.parse(response.text);
      return {
        text: data.text,
        author: data.author || "Неизвестный автор"
      };
    }
    
    return FALLBACK_QUOTE;

  } catch (error) {
    console.error("Error fetching quote from Gemini:", error);
    return FALLBACK_QUOTE;
  }
};