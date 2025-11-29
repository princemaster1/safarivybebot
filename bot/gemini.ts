import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

let ai: GoogleGenAI | null = null;

if (apiKey) {
    ai = new GoogleGenAI({ apiKey: apiKey });
}

export const generateResponse = async (prompt: string): Promise<string> => {
    if (!ai) return "⚠️ Gemini API Key is missing in environment variables.";

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                // Limit output tokens slightly to avoid huge messages in WA
                maxOutputTokens: 500, 
            }
        });
        
        return response.text || "No response generated.";
    } catch (error) {
        console.error("Gemini API Error:", error);
        return "❌ Error generating AI response.";
    }
};
