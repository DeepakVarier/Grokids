
import { GoogleGenAI, Type } from "@google/genai";
import { Book } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateBookDescription = async (title: string, author: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a short, engaging, child-friendly description for the book "${title}" by ${author}. Focus on the magic, adventure, or learning aspect. Keep it under 150 characters.`,
    });
    return response.text?.trim() || "A wonderful adventure awaits in this book!";
  } catch (error) {
    console.error("AI Error:", error);
    return "A wonderful adventure awaits in this book!";
  }
};

export const getAIBookRecommendations = async (historyTitles: string[]): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Based on these children's books: ${historyTitles.join(', ')}, suggest 3 similar categories or themes for kids. Return just a comma separated list of 3 themes.`,
    });
    return response.text?.split(',').map(s => s.trim()) || ["Adventure", "Magic", "Science"];
  } catch (error) {
    return ["Adventure", "Magic", "Science"];
  }
};

export const getRecommendedBookIds = async (currentBook: Book, allBooks: Book[]): Promise<{ids: string[], reason: string}> => {
  try {
    const candidates = allBooks
      .filter(b => b.id !== currentBook.id)
      .map(b => ({ id: b.id, title: b.title, category: b.category, ageGroup: b.ageGroup }));

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a children's librarian. A child just read "${currentBook.title}" (Category: ${currentBook.category}, Age: ${currentBook.ageGroup}). 
      From this list of available books: ${JSON.stringify(candidates)}, pick the top 3 best next reads.
      
      Return a JSON object with:
      1. "ids": an array of the selected book IDs.
      2. "reason": a short, encouraging 1-sentence explanation of why these books were chosen together.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            ids: { type: Type.ARRAY, items: { type: Type.STRING } },
            reason: { type: Type.STRING }
          },
          required: ["ids", "reason"]
        }
      }
    });

    const result = JSON.parse(response.text || '{"ids": [], "reason": ""}');
    return result;
  } catch (error) {
    console.error("Recommendation Error:", error);
    // Fallback to simple category matching if AI fails
    const fallbackIds = allBooks
      .filter(b => b.id !== currentBook.id && (b.category === currentBook.category || b.ageGroup === currentBook.ageGroup))
      .slice(0, 3)
      .map(b => b.id);
    return { ids: fallbackIds, reason: "Hand-picked favorites for young readers like you!" };
  }
};
