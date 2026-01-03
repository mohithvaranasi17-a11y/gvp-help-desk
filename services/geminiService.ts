
import { GoogleGenAI, Type } from "@google/genai";
import { Category } from "../types";
import { CATEGORIES } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function classifyQuery(query: string): Promise<Category> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Classify the following college helpdesk query into EXACTLY one of these categories: ${CATEGORIES.join(', ')}. 
      Query: "${query}"
      - Questions about companies, jobs, or careers go to Placements.
      - Questions about locations, labs, or rooms go to Campus Guide.
      - Questions about Wi-Fi, counseling, or IT go to Support.
      - Questions about food, canteen, or portal links go to Daily Essentials.
      Return only the category name.`,
      config: {
        temperature: 0.1,
      }
    });

    const category = response.text?.trim() as Category;
    if (CATEGORIES.includes(category)) {
      return category;
    }
    return 'Admissions'; // Default fallback
  } catch (error) {
    console.error('Error classifying query:', error);
    return 'Admissions';
  }
}

export async function generateResponse(
  query: string, 
  category: Category, 
  context: string,
  history: { role: 'user' | 'assistant', content: string }[]
): Promise<string> {
  try {
    const chatHistory = history.map(h => ({
      role: h.role,
      parts: [{ text: h.content }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...chatHistory,
        {
          role: 'user',
          parts: [{ text: `You are a helpful college helpdesk assistant for Gayatri Vidya Parishad (GVP). 
            The user is asking about ${category}. 
            Here is the GVP-specific data: "${context}".
            Please answer based ONLY on this information. 
            If the user asks for directions, be precise based on the Campus Guide.
            If the user asks for placements, mention the recruiters.
            User Query: "${query}"` 
          }]
        }
      ],
      config: {
        systemInstruction: "You are the official GVP AI Assistant. You are professional, supportive, and knowledgeable about the MVP Colony campus.",
        temperature: 0.7,
      }
    });

    return response.text || "I'm sorry, I couldn't process your request.";
  } catch (error) {
    console.error('Error generating response:', error);
    return "I encountered an error while trying to help. Please try again or contact the GVP helpdesk.";
  }
}
