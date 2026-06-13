import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

export const model = "gemini-3-flash-preview";

function getAIInstance() {
  // Check both locations for the API key to support AI Studio and local dev
  const apiKey = process.env.GEMINI_API_KEY || import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY_MISSING");
  }
  return new GoogleGenAI({ apiKey });
}

export interface InterviewConfig {
  role: string;
  company: string;
  difficulty: "beginner" | "intermediate" | "expert";
  type: "behavioral" | "technical" | "mixed";
}

export async function startInterview(config: InterviewConfig) {
  const ai = getAIInstance();
  const chat = ai.chats.create({
    model,
// ... rest of the function
    config: {
      systemInstruction: `You are a professional interviewer for ${config.company}. 
      You are interviewing a candidate for the ${config.role} position. 
      Difficulty level: ${config.difficulty}. 
      Interview type: ${config.type}.
      
      Your goal is to conduct a realistic mock interview. 
      1. Start by introducing yourself and the role.
      2. Ask one question at a time.
      3. Wait for the candidate's response.
      4. After each response, provide a brief, encouraging transition and move to the next question.
      5. Do NOT provide feedback during the interview unless specifically asked. 
      6. After 5-7 questions, conclude the interview and tell the candidate you'll get back to them.
      7. Keep your tone professional, slightly challenging but fair.`,
    },
  });

  return chat;
}

export async function getFeedback(history: { role: string; text: string }[]) {
  const ai = getAIInstance();
  const prompt = `As an expert interview coach, review the following mock interview transcript and provide constructive feedback.
  
  Transcript:
  ${history.map((m) => `${m.role.toUpperCase()}: ${m.text}`).join("\n\n")}
  
  Provide feedback in the following JSON format:
  {
    "overallScore": number (0-100),
    "strengths": string[],
    "areasForImprovement": string[],
    "sampleBetterResponses": { "question": string, "suggestion": string }[],
    "summary": string
  }`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  return JSON.parse(response.text || "{}");
}
