import React, { useRef, useEffect, forwardRef, useImperativeHandle } from 'react';
import { FlatList, View, Text, Image, StyleSheet } from 'react-native';
import { Message } from '../../types';
import { COLORS, SPACING, FONT_SIZE, BORDER_RADIUS, FONTS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';
import { useUserStore } from '../../stores/useUserStore';
import { useStreakStore } from '../../stores/useStreakStore';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import ReflectionChips from './ReflectionChips';

interface MessageListProps {
  messages: Message[];
  isStreaming: boolean;
  onSendMessage?: (text: string) => void;
  highlightedMessageId?: string | null;
}

export interface MessageListHandle {
  scrollToMessage: (messageId: string) => void;
}

function getDateLabel(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();

  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.round(
    (startOfToday.getTime() - startOfDate.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

function shouldShowDateSeparator(messages: Message[], index: number): boolean {
  const current = messages[index];
  if (index === 0) return true;

  const prev = messages[index - 1];
  const currDate = new Date(current.timestamp);
  const prevDate = new Date(prev.timestamp);

  return (
    currDate.getDate() !== prevDate.getDate() ||
    currDate.getMonth() !== prevDate.getMonth() ||
    currDate.getFullYear() !== prevDate.getFullYear()
  );
}

function DateSeparator({ label }: { label: string }) {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;

  return (
    <View style={styles.dateSeparator}>
      <View style={[styles.datePill, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.dateText, { color: colors.textMuted }]}>{label}</Text>
      </View>
    </View>
  );
}

function EmptyState({ onSendMessage }: { onSendMessage?: (text: string) => void }) {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;
  const userName = useUserStore((s) => s.name);
  const currentStreak = useStreakStore((s) => s.currentStreak);

  return (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyLogoWrap}>
        <Image
          source={
            isDark
              ? require('../../../assets/logodark.png')
              : require('../../../assets/logolight.png')
          }
          style={styles.emptyLogo}
          resizeMode="cover"
        />
      </View>
      <Text style={[styles.emptyTitle, { color: colors.text }]}>
        Namaste{userName ? `, ${userName}` : ''}! 🙏
      </Text>

      {currentStreak > 0 && (
        <View style={[styles.streakBadge, { backgroundColor: colors.secondaryLight }]}>
          <Text style={[styles.streakText, { color: colors.secondary }]}>
            🔥 {currentStreak} day streak
          </Text>
        </View>
      )}

      <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>
        Share what's on your mind.{'\n'}I'm here to listen and help.
      </Text>

      {onSendMessage && (
        <View style={styles.chipsWrap}>
          <ReflectionChips onChipPress={onSendMessage} />
        </View>
      )}
    </View>
  );
}

const MessageList = forwardRef<MessageListHandle, MessageListProps>(
  ({ messages, isStreaming, onSendMessage, highlightedMessageId }, ref) => {
    const listRef = useRef<FlatList>(null);

    useImperativeHandle(ref, () => ({
      scrollToMessage: (messageId: string) => {
        const index = messages.findIndex((m) => m.id === messageId);
        if (index >= 0 && listRef.current) {
          listRef.current.scrollToIndex({
            index,
            animated: true,
            viewPosition: 0.3,
          });
        }
      },
    }));

    useEffect(() => {
      if (messages.length > 0 && !highlightedMessageId) {
        setTimeout(() => {
          listRef.current?.scrollToEnd({ animated: true });
        }, 100);
      }
    }, [messages.length, messages[messages.length - 1]?.content, highlightedMessageId]);

    const showTyping =
      isStreaming && (messages.length === 0 || !messages[messages.length - 1]?.isStreaming);

    return (
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => {
          const showDate = shouldShowDateSeparator(messages, index);
          const dateLabel = showDate ? getDateLabel(item.timestamp) : null;

          return (
            <>
              {dateLabel && <DateSeparator label={dateLabel} />}
              <MessageBubble
                message={item}
                highlighted={item.id === highlightedMessageId}
              />
            </>
          );
        }}
        contentContainerStyle={[
          styles.listContent,
          messages.length === 0 && styles.emptyListContent,
        ]}
        style={{ backgroundColor: 'transparent' }}
        ListEmptyComponent={<EmptyState onSendMessage={onSendMessage} />}
        ListFooterComponent={showTyping ? <TypingIndicator /> : null}
        showsVerticalScrollIndicator={false}
        scrollEnabled={messages.length > 0}
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => {
          if (messages.length > 0 && !highlightedMessageId) {
            listRef.current?.scrollToEnd({ animated: false });
          }
        }}
        onScrollToIndexFailed={(info) => {
          setTimeout(() => {
            listRef.current?.scrollToIndex({
              index: info.index,
              animated: true,
              viewPosition: 0.3,
            });
          }, 200);
        }}
      />
    );
  },
);

export default MessageList;

const styles = StyleSheet.create({
  listContent: {
    paddingVertical: SPACING.sm,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  dateSeparator: {
    alignItems: 'center',
    marginVertical: SPACING.sm,
  },
  datePill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
  },
  dateText: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.medium,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
  },
  emptyLogoWrap: {
    width: 80,
    height: 80,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: SPACING.md,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
  emptyLogo: {
    width: 80,
    height: 80,
  },
  emptyTitle: {
    fontSize: FONT_SIZE.title,
    fontFamily: FONTS.semiBold,
    marginBottom: SPACING.sm,
  },
  streakBadge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    marginBottom: SPACING.sm,
  },
  streakText: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.semiBold,
  },
  emptySubtitle: {
    fontSize: FONT_SIZE.bodyLarge,
    textAlign: 'center',
    lineHeight: 24,
    fontFamily: FONTS.regular,
  },
  chipsWrap: {
    marginTop: SPACING.lg,
    paddingHorizontal: SPACING.sm,
  },
});
