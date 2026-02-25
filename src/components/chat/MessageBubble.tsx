import React from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Message } from '../../types';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';
import { useBookmarkStore } from '../../stores/useBookmarkStore';
import VerseCard from './VerseCard';

interface MessageBubbleProps {
  message: Message;
  highlighted?: boolean;
}

export default function MessageBubble({ message, highlighted }: MessageBubbleProps) {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;
  const isUser = message.role === 'user';

  const bookmarks = useBookmarkStore((s) => s.bookmarks);
  const addMessageBookmark = useBookmarkStore((s) => s.addMessageBookmark);
  const removeMessageBookmark = useBookmarkStore((s) => s.removeMessageBookmark);

  const isSaved =
    !isUser &&
    bookmarks.some(
      (b) =>
        b.type === 'message' &&
        b.content === message.content &&
        b.timestamp === message.timestamp,
    );

  const handleLongPress = () => {
    if (isUser || message.isStreaming) return;

    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }

    if (isSaved) {
      const bookmark = bookmarks.find(
        (b) =>
          b.type === 'message' &&
          b.content === message.content &&
          b.timestamp === message.timestamp,
      );
      Alert.alert('Remove Bookmark', 'Remove this saved message?', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => bookmark && removeMessageBookmark(bookmark.id),
        },
      ]);
    } else {
      Alert.alert('Save Message', 'Bookmark this message for later?', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Save',
          onPress: () => addMessageBookmark(message.content, message.timestamp),
        },
      ]);
    }
  };

  const bubbleStyle = isUser
    ? { backgroundColor: colors.userBubble, alignSelf: 'flex-end' as const }
    : { backgroundColor: colors.botBubble, alignSelf: 'flex-start' as const };

  const textColor = isUser ? colors.textOnPrimary : colors.text;

  const time = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  const displayText = message.content;

  const BubbleWrapper = isUser ? View : TouchableOpacity;
  const wrapperProps = isUser
    ? {}
    : { onLongPress: handleLongPress, activeOpacity: 0.8 };

  return (
    <View style={[styles.wrapper, isUser ? styles.wrapperUser : styles.wrapperBot]}>
      <BubbleWrapper
        {...(wrapperProps as any)}
        style={[
          styles.bubble,
          bubbleStyle,
          isUser ? styles.bubbleUser : styles.bubbleBot,
          highlighted && { borderWidth: 2, borderColor: colors.primary },
        ]}
      >
        <Text style={[styles.text, { color: textColor }]}>{displayText}</Text>

        {!isUser && message.verseRefs && message.verseRefs.length > 0
          ? message.verseRefs.map((ref, i) => (
              <VerseCard key={`${ref.chapter}-${ref.verse}-${i}`} verse={ref} />
            ))
          : null}

        {message.isStreaming ? (
          <Text style={[styles.cursor, { color: textColor }]}>|</Text>
        ) : null}

        {isSaved && (
          <View style={styles.bookmarkBadge}>
            <Ionicons name="bookmark" size={12} color={colors.secondary} />
          </View>
        )}
      </BubbleWrapper>
      <Text
        style={[
          styles.time,
          { color: colors.textMuted },
          isUser ? styles.timeUser : styles.timeBot,
        ]}
      >
        {time}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: SPACING.xs,
    paddingHorizontal: SPACING.md,
  },
  wrapperUser: {
    alignItems: 'flex-end',
  },
  wrapperBot: {
    alignItems: 'flex-start',
  },
  bubble: {
    maxWidth: '82%',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
  },
  bubbleUser: {
    borderRadius: BORDER_RADIUS.bubble,
    borderBottomRightRadius: SPACING.xs,
  },
  bubbleBot: {
    borderRadius: BORDER_RADIUS.bubble,
    borderBottomLeftRadius: SPACING.xs,
  },
  text: {
    fontSize: FONT_SIZE.bodyLarge,
    lineHeight: 22,
    fontFamily: FONTS.regular,
  },
  cursor: {
    fontSize: FONT_SIZE.bodyLarge,
    fontFamily: FONTS.regular,
    opacity: 0.6,
  },
  time: {
    fontSize: FONT_SIZE.caption - 1,
    marginTop: 2,
    fontFamily: FONTS.regular,
  },
  timeUser: {
    marginRight: 4,
  },
  timeBot: {
    marginLeft: 4,
  },
  bookmarkBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
  },
});
