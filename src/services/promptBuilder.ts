import { BASE_SYSTEM_PROMPT } from '../constants/systemPrompt';
import { findRelevantVerses } from './verseSearch';
import { Message } from '../types';

/**
 * Build the full system prompt with dynamic context including
 * user name, mood, and relevant Gita verses.
 */
export function buildSystemPrompt(
  userName: string,
  userMessage: string,
  moods?: string[],
): string {
  let prompt = BASE_SYSTEM_PROMPT;

  // Add user context
  prompt += `\n\n## Current User Context`;
  prompt += `\nThe user's name is ${userName || 'friend'}.`;

  if (moods && moods.length > 0) {
    prompt += `\nThe user is currently feeling: ${moods.join(', ')}. Be sensitive to these emotional states.`;
  }

  // Find and inject relevant verses
  const relevantVerses = findRelevantVerses(userMessage, 3);

  if (relevantVerses.length > 0) {
    prompt += `\n\n## Relevant Gita Verses for This Conversation`;
    prompt += `\nHere are some verses that may be relevant to what the user is discussing. Use them ONLY if they naturally fit the conversation:\n`;

    for (const verse of relevantVerses) {
      prompt += `\n- **[Gita ${verse.chapter}.${verse.verse}]**: ${verse.translation}`;
      prompt += `\n  Summary: ${verse.summary}`;
    }

    prompt += `\n\nRemember: Only reference a verse if it truly fits. Do not force verse references.`;
  }

  return prompt;
}

/**
 * Convert app messages to Gemini chat history format.
 * Keeps the last 20 messages and maps 'bot' role to 'model'.
 */
export function buildChatHistory(
  messages: Message[],
): Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> {
  const recentMessages = messages.slice(-20);

  return recentMessages.map((msg) => ({
    role: msg.role === 'bot' ? ('model' as const) : ('user' as const),
    parts: [{ text: msg.content }],
  }));
}
