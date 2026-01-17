
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";
import { CHATBOT_SYSTEM_PROMPT } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

export const generateChatResponse = async (
  history: ChatMessage[], 
  userMessage: string,
  attachment?: { mimeType: string; data: string }
): Promise<string> => {
  try {
    const chatHistory = history
      .filter((msg) => msg.role !== 'system')
      .map((msg) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }],
      }));

    const systemMsg = history.find((msg) => msg.role === 'system');
    const systemInstruction = systemMsg ? systemMsg.text : CHATBOT_SYSTEM_PROMPT;

    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      history: chatHistory,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    let messagePayload;
    if (attachment) {
      messagePayload = {
        role: 'user',
        parts: [
          {
            inlineData: {
              mimeType: attachment.mimeType,
              data: attachment.data,
            },
          },
          { text: userMessage || "Please analyze this document." }
        ]
      };
    } else {
      messagePayload = { message: userMessage };
    }

    const response = await chat.sendMessage(messagePayload);
    return response.text || "I apologize, but I couldn't generate a response.";
  } catch (error) {
    console.error("Error generating chat response:", error);
    return "I apologize, but I am currently unable to connect to the assistant. Please try again later.";
  }
};

export interface RealTimeInsight {
  title: string;
  snippet: string;
  category: string;
  sources: { title: string; uri: string }[];
}

export const fetchRealTimeLegalInsights = async (): Promise<RealTimeInsight[]> => {
  try {
    // Highly specific prompt targeting the firm's practice areas and geographic focus
    const prompt = `
      List 3 significant legal news items, legislative updates, or recent court rulings from 2024 or 2025 that affect Kansas (KS) or Missouri (MO). 
      Focus ONLY on these practice areas: Personal Injury, Family Law, Criminal Defense, Business/Corporate Law, and Employment Law.
      
      For each item:
      1. Provide a professional headline.
      2. Provide a 2-sentence summary of the legal change or ruling.
      3. Identify which specific practice area it falls under.
      
      Format your response clearly so each item is distinct.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.2,
      }
    });

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources = chunks.map((chunk: any) => ({
      title: chunk.web?.title || 'Verified Legal Source',
      uri: chunk.web?.uri || '#'
    })).filter((s: any) => s.uri !== '#');

    const text = response.text || "";
    
    // Improved parsing for structured text
    const sections = text.split(/(?=\d\.)|(?=\n\n)/).filter(s => s.trim().length > 20);
    const items: RealTimeInsight[] = sections.slice(0, 3).map((t, i) => {
      const lines = t.trim().split('\n').filter(l => l.trim().length > 0);
      const title = lines[0].replace(/^\d\.\s*/, '').replace(/[*#]/g, '').trim();
      const categoryMatch = t.match(/(Personal Injury|Family Law|Criminal Defense|Business|Employment)/i);
      
      return {
        title: title || "Legal Update",
        snippet: lines.slice(1).join(' ').replace(/[*#]/g, '').trim(),
        category: categoryMatch ? categoryMatch[0].toUpperCase() : "GENERAL LAW",
        sources: sources.slice(i * 2, (i * 2) + 2)
      };
    });

    return items;
  } catch (error) {
    console.error("Failed to fetch real-time insights:", error);
    return [];
  }
};

export interface VoiceResponse {
  text: string;
  audioData?: string;
}

export const simulateVoiceResponse = async (audioBlob: Blob): Promise<VoiceResponse> => {
  try {
    const base64Data = await blobToBase64(audioBlob);
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: audioBlob.type || 'audio/wav',
              data: base64Data,
            },
          },
          { text: "You are Hannah, a legal assistant for Summit Law Group. Respond to the user's audio query professionally and concisely in 1-2 sentences. Do NOT give legal advice." },
        ],
      },
      config: {
        systemInstruction: CHATBOT_SYSTEM_PROMPT,
      }
    });
    
    return {
      text: response.text || "(No response generated)",
    };

  } catch (error) {
    console.error("Error processing voice response:", error);
    return { text: "I apologize, but I am currently unable to process your voice request." };
  }
};
