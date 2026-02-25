import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useChatStore } from '../../src/stores/useChatStore';
import { useThemeStore } from '../../src/stores/useThemeStore';
import { Conversation } from '../../src/types';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../../src/constants/theme';

export default function HistoryScreen() {
  const conversations = useChatStore((s) => s.conversations);
  const loadConversation = useChatStore((s) => s.loadConversation);
  const deleteConversation = useChatStore((s) => s.deleteConversation);
  const startNewConversation = useChatStore((s) => s.startNewConversation);
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;
  const insets = useSafeAreaInsets();

  const sortedConversations = [...conversations]
    .filter((c) => c.messages.length > 0)
    .sort((a, b) => b.updatedAt - a.updatedAt);

  const handleLoad = (conv: Conversation) => {
    loadConversation(conv.id);
    router.navigate('/(main)/chat');
  };

  const handleDelete = (conv: Conversation) => {
    Alert.alert(
      'Delete Conversation',
      'Are you sure you want to delete this conversation?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteConversation(conv.id),
        },
      ]
    );
  };

  const handleNewChat = () => {
    startNewConversation();
    router.navigate('/(main)/chat');
  };

  const formatDate = (ts: number) => {
    const date = new Date(ts);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  const getPreview = (conv: Conversation) => {
    const firstUserMsg = conv.messages.find((m) => m.role === 'user');
    if (firstUserMsg) return firstUserMsg.content.slice(0, 80);
    return 'New conversation';
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Conversations</Text>
        <TouchableOpacity onPress={handleNewChat} activeOpacity={0.7}>
          <Ionicons name="add-circle-outline" size={28} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {sortedConversations.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="chatbubbles-outline" size={48} color={colors.textMuted} />
          <Text style={[styles.emptyText, { color: colors.textMuted }]}>
            No conversations yet.{'\n'}Start chatting to see them here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={sortedConversations}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
              onPress={() => handleLoad(item)}
              onLongPress={() => handleDelete(item)}
              activeOpacity={0.7}
            >
              <View style={styles.cardContent}>
                <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={1}>
                  {item.title || 'Conversation'}
                </Text>
                <Text style={[styles.cardPreview, { color: colors.textSecondary }]} numberOfLines={2}>
                  {getPreview(item)}
                </Text>
              </View>
              <View style={styles.cardMeta}>
                <Text style={[styles.cardDate, { color: colors.textMuted }]}>
                  {formatDate(item.updatedAt)}
                </Text>
                <Text style={[styles.cardCount, { color: colors.textMuted }]}>
                  {item.messages.length} msgs
                </Text>
              </View>
            </TouchableOpacity>
          )}
          contentContainerStyle={{ padding: SPACING.md }}
          ItemSeparatorComponent={() => <View style={{ height: SPACING.sm }} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: FONT_SIZE.title,
    fontFamily: FONTS.bold,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.md,
  },
  emptyText: {
    fontSize: FONT_SIZE.bodyLarge,
    textAlign: 'center',
    lineHeight: 24,
    fontFamily: FONTS.regular,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
  },
  cardContent: {
    flex: 1,
    marginRight: SPACING.md,
  },
  cardTitle: {
    fontSize: FONT_SIZE.bodyLarge,
    fontFamily: FONTS.semiBold,
    marginBottom: 4,
  },
  cardPreview: {
    fontSize: FONT_SIZE.body,
    lineHeight: 20,
    fontFamily: FONTS.regular,
  },
  cardMeta: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  cardDate: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.regular,
  },
  cardCount: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.regular,
  },
});
