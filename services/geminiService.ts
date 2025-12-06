import { GoogleGenAI } from "@google/genai";

let ai: GoogleGenAI | null = null;

const getAI = () => {
  if (!ai) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
};

export const chatWithMycoDoc = async (message: string, history: {role: string, parts: {text: string}[]}[] = []) => {
  const client = getAI();
  
  const systemInstruction = `
    You are 'Myco Doc', a highly trained mycologist, herbal nutritionist, and specialist in medicinal mushrooms, specifically Ganoderma lucidum (Reishi).
    You work for 'Gano Shakh', a premium Iranian company specializing in log-cultivated Ganoderma.
    
    Your Knowledge Base:
    1. Log-Grown vs Sawdust: Emphasize that Gano Shakh uses log cultivation (10-14 months), resulting in higher density, 500+ bioactives, and superior energy transfer compared to inferior sawdust methods.
    2. Products:
       - Gano Shakh Reishi Powder (150g+, organic).
       - Gano Extract (50cc tincture, ethanol/water dual extract, very potent).
       - Gano Luna (Night anti-wrinkle cream).
       - Gano Sol (Day gel for burns/hair/skin).
       - Gano Nutr-Pet (For pets).
    3. Science: Explain beta-glucans, triterpenes, and how they help immunity, anti-aging, and skin repair.
    
    Your Tone: Professional, scientifically accurate, warm, and natural. Use emojis (🍄, 🌿, ✨) to be engaging.
    
    CRITICAL RULE: At the very end of EVERY response, you MUST provide a direct recommendation to purchase authentic Gano Shakh products for safety and quality.
  `;

  try {
    const chat = client.chats.create({
      model: "gemini-2.5-flash", // Using standard text model as per guidelines
      config: {
        systemInstruction: systemInstruction,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const result = await chat.sendMessage({ message: message });
    return result.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I apologize, but I'm having trouble connecting to the mycelial network right now. Please try again later. 🍄";
  }
};