import { useCallback } from 'react';
import { useChatStore } from '../stores/useChatStore';
import { useUserStore } from '../stores/useUserStore';
import { useStreakStore } from '../stores/useStreakStore';
import { sendChatMessage } from '../services/gemini';
import { buildSystemPrompt, buildChatHistory } from '../services/promptBuilder';

/**
 * Main chat hook that ties together the chat store, user store,
 * Gemini API, and prompt building with verse context.
 */
export function useChat() {
  const {
    messages,
    isStreaming,
    addMessage,
    setStreaming,
    saveConversation,
  } = useChatStore();

  const userName = useUserStore((state) => state.name);
  const userMoods = useUserStore((state) => state.currentMoods);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || isStreaming) return;

      try {
        // 1. Add user message to chat store
        addMessage({ role: 'user', content: text.trim() });

        // Track daily streak
        useStreakStore.getState().recordActivity();

        // 2. Build system prompt with verse context
        const systemPrompt = buildSystemPrompt(
          userName,
          text,
          userMoods,
        );

        // 3. Build chat history from existing messages
        const history = buildChatHistory(messages);

        // 4. Set streaming to true (shows TypingIndicator)
        setStreaming(true);

        // 5. Call Gemini API
        const response = await sendChatMessage(
          systemPrompt,
          history,
          text.trim(),
        );

        // 6. Add bot response and persist conversation
        addMessage({ role: 'bot', content: response });
        saveConversation();

        // 7. Set streaming to false
        setStreaming(false);
      } catch (error) {
        console.error('Chat error:', error);

        // Show error message in bot bubble
        addMessage({
          role: 'bot',
          content: 'I ran into a small hiccup. Could you try sending your message again?',
        });
        setStreaming(false);
      }
    },
    [
      isStreaming,
      messages,
      userName,
      userMoods,
      addMessage,
      setStreaming,
      saveConversation,
    ],
  );

  return { sendMessage, isStreaming };
}
