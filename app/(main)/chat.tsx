import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useChatStore } from '../../src/stores/useChatStore';
import { useThemeStore } from '../../src/stores/useThemeStore';
import { useUserStore } from '../../src/stores/useUserStore';
import { useChat } from '../../src/hooks/useChat';
import { COLORS } from '../../src/constants/theme';
import { generateMoodWelcome } from '../../src/utils/moodWelcome';
import MessageList, { MessageListHandle } from '../../src/components/chat/MessageList';
import ChatInput from '../../src/components/chat/ChatInput';
import ChatHeader from '../../src/components/chat/ChatHeader';
import ChatBackground from '../../src/components/chat/ChatBackground';

export default function ChatScreen() {
  const messages = useChatStore((s) => s.messages);
  const isStreaming = useChatStore((s) => s.isStreaming);
  const addMessage = useChatStore((s) => s.addMessage);
  const currentConversationId = useChatStore((s) => s.currentConversationId);
  const startNewConversation = useChatStore((s) => s.startNewConversation);
  const userName = useUserStore((s) => s.name);
  const userMoods = useUserStore((s) => s.currentMoods);
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;
  const insets = useSafeAreaInsets();
  const { sendMessage } = useChat();
  const welcomeSentRef = useRef<string | null>(null);
  const messageListRef = useRef<MessageListHandle>(null);

  // Search state
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);

  const matchedMessageIds = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    return messages
      .filter((m) => m.content.toLowerCase().includes(query))
      .map((m) => m.id);
  }, [messages, searchQuery]);

  const highlightedMessageId =
    matchedMessageIds.length > 0 ? matchedMessageIds[currentMatchIndex] : null;

  // Scroll to the highlighted message whenever it changes
  useEffect(() => {
    if (highlightedMessageId) {
      messageListRef.current?.scrollToMessage(highlightedMessageId);
    }
  }, [highlightedMessageId]);

  const handleSearchToggle = useCallback(() => {
    setIsSearching((prev) => {
      if (prev) {
        // Closing search — clear state
        setSearchQuery('');
        setCurrentMatchIndex(0);
      }
      return !prev;
    });
  }, []);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentMatchIndex(0);
  }, []);

  const handleNextMatch = useCallback(() => {
    setCurrentMatchIndex((prev) =>
      matchedMessageIds.length > 0 ? (prev + 1) % matchedMessageIds.length : 0,
    );
  }, [matchedMessageIds.length]);

  const handlePrevMatch = useCallback(() => {
    setCurrentMatchIndex((prev) =>
      matchedMessageIds.length > 0
        ? (prev - 1 + matchedMessageIds.length) % matchedMessageIds.length
        : 0,
    );
  }, [matchedMessageIds.length]);

  useEffect(() => {
    if (!currentConversationId) {
      startNewConversation();
    }
  }, [currentConversationId, startNewConversation]);

  // Inject mood-based welcome message when a new conversation starts
  useEffect(() => {
    if (
      currentConversationId &&
      messages.length === 0 &&
      userMoods.length > 0 &&
      welcomeSentRef.current !== currentConversationId
    ) {
      const welcome = generateMoodWelcome(userName, userMoods);
      if (welcome) {
        welcomeSentRef.current = currentConversationId;
        addMessage({ role: 'bot', content: welcome });
      }
    }
  }, [currentConversationId, messages.length, userMoods, userName, addMessage]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ChatHeader
        onNewChat={startNewConversation}
        isSearching={isSearching}
        searchQuery={searchQuery}
        onSearchToggle={handleSearchToggle}
        onSearchChange={handleSearchChange}
        matchCount={matchedMessageIds.length}
        currentMatchIndex={currentMatchIndex}
        onNextMatch={handleNextMatch}
        onPrevMatch={handlePrevMatch}
      />
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}
      >
        <View style={styles.messagesArea}>
          <ChatBackground />
          <MessageList
            ref={messageListRef}
            messages={messages}
            isStreaming={isStreaming}
            onSendMessage={sendMessage}
            highlightedMessageId={highlightedMessageId}
          />
        </View>
        <View style={{ paddingBottom: Math.max(insets.bottom, 4) }}>
          <ChatInput onSend={sendMessage} disabled={isStreaming} />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  messagesArea: {
    flex: 1,
  },
});
