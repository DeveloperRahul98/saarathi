import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY,
});

export interface ChatMessage {
  role: 'user' | 'model';
  parts: Array<{ text: string }>;
}

/**
 * Send a chat message to Gemini and get a response.
 * Uses non-streaming for reliability in React Native.
 */
export async function sendChatMessage(
  systemPrompt: string,
  history: ChatMessage[],
  userMessage: string,
): Promise<string> {
  try {
    const contents = [
      ...history,
      {
        role: 'user' as const,
        parts: [{ text: userMessage }],
      },
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.8,
        topP: 0.95,
        maxOutputTokens: 1024,
      },
    });

    const text = response.text;
    if (!text) {
      return 'I seem to be having trouble gathering my thoughts right now. Could you try again?';
    }

    return text;
  } catch (error: any) {
    console.error('Gemini API error:', JSON.stringify({
      message: error?.message,
      status: error?.status,
      statusText: error?.statusText,
      code: error?.code,
      full: error?.toString(),
    }, null, 2));

    const errorMessage = error?.message || error?.toString() || '';
    const statusCode = error?.status || error?.code || 0;

    const isRateLimit =
      statusCode === 429 ||
      errorMessage.includes('429') ||
      errorMessage.includes('RESOURCE_EXHAUSTED') ||
      errorMessage.includes('quota');

    // DEBUG: Show full error in chat bubble temporarily
    const debugInfo = `[DEBUG] Status: ${statusCode} | Message: ${errorMessage.substring(0, 200)}`;

    if (isRateLimit) {
      return `${debugInfo}\n\n🙏 I need a moment of rest — like Arjuna pausing before battle.\n\n Take a deep breath, maybe reflect on our conversation, and try again in a minute or two.\n\n*"Patience is the companion of wisdom."* — [Gita 2.14]`;
    }

    return `${debugInfo}\n\nI'm having a little trouble connecting right now. Please check your internet connection and try again in a moment.`;
  }
}
