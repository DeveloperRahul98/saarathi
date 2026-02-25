import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';
import { useBookmarkStore } from '../../stores/useBookmarkStore';
import { useLanguageStore, Language } from '../../stores/useLanguageStore';
import { VerseThemeEntry, VerseBookmark, MessageBookmark } from '../../types';
import verseThemes from '../../data/verseThemes.json';

const allVerses = verseThemes as VerseThemeEntry[];

function getTranslation(verse: VerseThemeEntry, language: Language): string {
  if (language === 'hi') return verse.translation_hi || verse.translation;
  if (language === 'te') return verse.translation_te || verse.translation;
  return verse.translation;
}

function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diffDays = Math.floor(
    (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return date.toLocaleDateString();
}

export default function BookmarksSection() {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;
  const language = useLanguageStore((s) => s.language);
  const bookmarks = useBookmarkStore((s) => s.bookmarks);
  const removeVerseBookmark = useBookmarkStore((s) => s.removeVerseBookmark);
  const removeMessageBookmark = useBookmarkStore((s) => s.removeMessageBookmark);

  const verseBookmarks = bookmarks.filter((b) => b.type === 'verse') as VerseBookmark[];
  const messageBookmarks = bookmarks.filter((b) => b.type === 'message') as MessageBookmark[];

  const savedVerses = verseBookmarks
    .map((b) => ({
      bookmark: b,
      verse: allVerses.find((v) => v.verse_id === b.verseId),
    }))
    .filter((item) => item.verse !== undefined);

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Your Bookmarks
      </Text>

      {bookmarks.length === 0 ? (
        <View style={[styles.emptyState, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="bookmark-outline" size={32} color={colors.textMuted} />
          <Text style={[styles.emptyText, { color: colors.textMuted }]}>
            No bookmarks yet.{'\n'}Save verses and messages you love.
          </Text>
        </View>
      ) : (
        <>
          {savedVerses.length > 0 && (
            <>
              <Text style={[styles.subHeader, { color: colors.textSecondary }]}>
                Saved Verses
              </Text>
              {savedVerses.map(({ bookmark, verse }) => (
                <View
                  key={bookmark.id}
                  style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <View style={styles.cardContent}>
                    <Text style={[styles.cardRef, { color: colors.textSecondary }]}>
                      Chapter {verse!.chapter}, Verse {verse!.verse}
                    </Text>
                    <Text
                      style={[styles.cardText, { color: colors.text }]}
                      numberOfLines={2}
                    >
                      "{getTranslation(verse!, language)}"
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => removeVerseBookmark(verse!.verse_id)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="bookmark" size={18} color={colors.secondary} />
                  </TouchableOpacity>
                </View>
              ))}
            </>
          )}

          {messageBookmarks.length > 0 && (
            <>
              <Text style={[styles.subHeader, { color: colors.textSecondary }]}>
                Saved Messages
              </Text>
              {messageBookmarks.map((bm) => (
                <View
                  key={bm.id}
                  style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <View style={styles.cardContent}>
                    <Text
                      style={[styles.cardText, { color: colors.text }]}
                      numberOfLines={3}
                    >
                      {bm.content}
                    </Text>
                    <Text style={[styles.cardDate, { color: colors.textMuted }]}>
                      {formatDate(bm.timestamp)}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => removeMessageBookmark(bm.id)}
                    activeOpacity={0.7}
                  >
                    <Ionicons name="bookmark" size={18} color={colors.secondary} />
                  </TouchableOpacity>
                </View>
              ))}
            </>
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.subtitle,
    fontFamily: FONTS.bold,
    marginBottom: SPACING.sm,
  },
  subHeader: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.semiBold,
    marginBottom: SPACING.sm,
    marginTop: SPACING.sm,
  },
  emptyState: {
    alignItems: 'center',
    padding: SPACING.xl,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    gap: SPACING.sm,
  },
  emptyText: {
    fontSize: FONT_SIZE.body,
    textAlign: 'center',
    lineHeight: 20,
    fontFamily: FONTS.regular,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    marginBottom: SPACING.sm,
  },
  cardContent: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  cardRef: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.medium,
    marginBottom: SPACING.xs,
  },
  cardText: {
    fontSize: FONT_SIZE.body,
    lineHeight: 20,
    fontFamily: FONTS.regular,
  },
  cardDate: {
    fontSize: FONT_SIZE.caption,
    marginTop: SPACING.xs,
    fontFamily: FONTS.regular,
  },
});
