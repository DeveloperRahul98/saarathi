import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Message, Conversation } from '../types';
import { parseVerseReferences } from '../utils/parseVerseRef';

interface ChatState {
  currentConversationId: string | null;
  conversations: Conversation[];
  messages: Message[];
  isStreaming: boolean;
}

interface ChatActions {
  addMessage: (msg: Omit<Message, 'id' | 'timestamp'>) => void;
  updateLastBotMessage: (content: string, isStreaming?: boolean) => void;
  setStreaming: (val: boolean) => void;
  saveConversation: () => void;
  startNewConversation: () => void;
  loadConversation: (id: string) => void;
  deleteConversation: (id: string) => void;
  clearAllHistory: () => void;
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

/**
 * Save current messages into the conversations array for the active conversation.
 */
function saveCurrentConversation(state: ChatState): Conversation[] {
  if (!state.currentConversationId || state.messages.length === 0) {
    return state.conversations;
  }

  const existingIndex = state.conversations.findIndex(
    (c) => c.id === state.currentConversationId,
  );

  const title =
    state.messages.find((m) => m.role === 'user')?.content.slice(0, 50) ||
    'New conversation';

  const conversation: Conversation = {
    id: state.currentConversationId,
    title,
    messages: [...state.messages],
    createdAt:
      existingIndex >= 0
        ? state.conversations[existingIndex].createdAt
        : Date.now(),
    updatedAt: Date.now(),
  };

  if (existingIndex >= 0) {
    const updated = [...state.conversations];
    updated[existingIndex] = conversation;
    return updated;
  }

  return [conversation, ...state.conversations];
}

export const useChatStore = create<ChatState & ChatActions>()(
  persist(
    (set, get) => ({
      currentConversationId: null,
      conversations: [],
      messages: [],
      isStreaming: false,

      addMessage: (msg) => {
        const newMessage: Message = {
          ...msg,
          id: generateId(),
          timestamp: Date.now(),
          verseRefs: msg.role === 'bot' && msg.content
            ? parseVerseReferences(msg.content)
            : undefined,
        };
        set((state) => ({
          messages: [...state.messages, newMessage],
          // Ensure we have a conversation id
          currentConversationId:
            state.currentConversationId ?? generateId(),
        }));
      },

      updateLastBotMessage: (content: string, isStreaming?: boolean) => {
        set((state) => {
          const messages = [...state.messages];
          // Find the last bot message
          for (let i = messages.length - 1; i >= 0; i--) {
            if (messages[i].role === 'bot') {
              messages[i] = {
                ...messages[i],
                content,
                isStreaming: isStreaming ?? false,
                // When streaming is done, parse verse references
                verseRefs:
                  isStreaming === false
                    ? parseVerseReferences(content)
                    : messages[i].verseRefs,
              };
              break;
            }
          }

          // When streaming is complete, persist the conversation
          const conversations =
            isStreaming === false
              ? saveCurrentConversation({
                  ...state,
                  messages,
                })
              : state.conversations;

          return { messages, conversations };
        });
      },

      setStreaming: (val: boolean) => set({ isStreaming: val }),

      saveConversation: () => {
        set((state) => ({
          conversations: saveCurrentConversation(state),
        }));
      },

      startNewConversation: () => {
        const state = get();
        // Save the current conversation before starting a new one
        const conversations = saveCurrentConversation(state);

        set({
          conversations,
          currentConversationId: generateId(),
          messages: [],
          isStreaming: false,
        });
      },

      loadConversation: (id: string) => {
        const state = get();
        // Save current conversation first
        const conversations = saveCurrentConversation(state);

        const conversation = conversations.find((c) => c.id === id);
        if (conversation) {
          set({
            conversations,
            currentConversationId: id,
            messages: [...conversation.messages],
            isStreaming: false,
          });
        }
      },

      deleteConversation: (id: string) => {
        set((state) => {
          const conversations = state.conversations.filter(
            (c) => c.id !== id,
          );
          // If we're deleting the active conversation, clear messages
          if (state.currentConversationId === id) {
            return {
              conversations,
              currentConversationId: null,
              messages: [],
              isStreaming: false,
            };
          }
          return { conversations };
        });
      },

      clearAllHistory: () => {
        set({
          conversations: [],
          currentConversationId: null,
          messages: [],
          isStreaming: false,
        });
      },
    }),
    {
      name: 'saarathi-chat-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        conversations: state.conversations,
        currentConversationId: state.currentConversationId,
      }),
    },
  ),
);
