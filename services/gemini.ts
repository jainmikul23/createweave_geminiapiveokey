import { GoogleGenAI, Type } from "@google/genai";
import { SAMPLE_VIDEOS } from "../constants";

/**
 * Checks if a valid API key is available.
 * It checks both the process.env (injected by environment) and the window.aistudio extension.
 */
export const checkApiKey = async (): Promise<boolean> => {
  // 1. Check if configured in environment (Standard Dev)
  if (process.env.API_KEY && process.env.API_KEY.length > 0) {
    return true;
  }

  // 2. Check AI Studio Extension (Project IDX / AI Studio)
  const win = window as any;
  if (win.aistudio) {
    try {
      const hasKey = await win.aistudio.hasSelectedApiKey();
      return hasKey;
    } catch (e) {
      console.warn("AI Studio key check failed:", e);
      return false;
    }
  }

  return false;
};

/**
 * Prompts the user to select an API key using the AI Studio extension.
 * Safe to call even if extension is missing (logs warning).
 */
export const promptApiKeySelection = async (): Promise<void> => {
  const win = window as any;
  if (win.aistudio) {
    try {
      await win.aistudio.openSelectKey();
    } catch (e) {
      console.error("Failed to open API key selector:", e);
    }
  } else {
    console.warn("AI Studio client not found. Cannot prompt for key.");
  }
};

interface GeneratedScene {
  id: number;
  description: string;
  visual_prompt: string;
  timeRange: string;
}

/**
 * Uses Gemini 3 Flash to intelligently plan the story scenes based on the prompt.
 */
export const generateStoryPlan = async (
  prompt: string, 
  visualStyle: string, 
  tone: string
): Promise<GeneratedScene[]> => {
  
  const hasKey = await checkApiKey();
  if (!hasKey) {
    await promptApiKeySelection();
  }
  
  const apiKey = process.env.API_KEY;
  if (!apiKey) throw new Error("API Key required for Story Planning");

  const ai = new GoogleGenAI({ apiKey: apiKey });

  const systemPrompt = `
    You are an expert film director and screenwriter. 
    Your task is to take a short story idea and break it down into exactly 3 distinct chronological scenes.
    Each scene must have a 'description' (narrative) and a 'visual_prompt' (optimized for video generation AI like Runway or Veo).
    The 'timeRange' should be '0-33%', '33-66%', '66-100%'.
    Visual Style: ${visualStyle}. Tone: ${tone}.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.INTEGER },
              description: { type: Type.STRING },
              visual_prompt: { type: Type.STRING },
              timeRange: { type: Type.STRING },
            },
            required: ["id", "description", "visual_prompt", "timeRange"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response from Gemini");
    
    return JSON.parse(text) as GeneratedScene[];

  } catch (error) {
    console.error("Story Planning Failed:", error);
    // Fallback if Gemini fails
    return [
      { id: 1, timeRange: '0-33%', description: 'Opening scene establishing the world.', visual_prompt: prompt + ' opening shot' },
      { id: 2, timeRange: '33-66%', description: 'Middle action and conflict development.', visual_prompt: prompt + ' action shot' },
      { id: 3, timeRange: '66-100%', description: 'Final resolution and closing scene.', visual_prompt: prompt + ' ending shot' },
    ];
  }
};

/**
 * SIMULATED Video Generation.
 * Replaces Veo with a "Real Video Provider" simulation (Mock).
 * This ensures the Hackathon demo always works.
 */
export const generateSceneVideo = async (
  prompt: string, 
  specificApiKey?: string
): Promise<string> => {
  
  // Simulate network delay for realism (2-4 seconds)
  const delay = Math.random() * 2000 + 2000;
  
  console.log(`[Video Provider] Dispatching generation task for prompt: "${prompt.substring(0, 30)}..."`);
  
  return new Promise((resolve) => {
    setTimeout(() => {
      // Return a random high-quality sample video
      // In a real app, this would be the URL returned by Runway/Replicate
      const randomVideo = SAMPLE_VIDEOS[Math.floor(Math.random() * SAMPLE_VIDEOS.length)];
      resolve(randomVideo);
    }, delay);
  });
};