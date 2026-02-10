import { GoogleGenAI } from "@google/genai";
import { TOURS } from '../constants';

// Initialize Gemini
// We use a safe check for process.env to prevent crashes in browser-only environments
const apiKey = (typeof process !== 'undefined' && process.env && process.env.API_KEY) || '';

let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

const SYSTEM_INSTRUCTION = `
Ты - виртуальный помощник компании "Benoy Travel" (Беной Тревел). 
Твоя цель - помогать клиентам выбирать туры в горы (Кавказ, Чечня, Дагестан).
Ты вежлив, используешь эмодзи гор и природы, отвечаешь кратко и по делу.
У тебя есть доступ к следующему списку туров (используй эту информацию для ответов):
${JSON.stringify(TOURS.map(t => ({ title: t.title, price: t.price, difficulty: t.difficulty, desc: t.description })))}

Если клиент спрашивает о чем-то, чего нет в списке, предложи связаться с менеджером по телефону.
Не придумывай цены.
`;

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!ai) {
    return "Извините, сервис ИИ временно недоступен (API Key не найден).";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
    
    return response.text || "Извините, я не смог сформировать ответ.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Произошла ошибка при связи с сервером.";
  }
};