import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';
import { useBookmarkStore } from '../../stores/useBookmarkStore';
import { useLanguageStore, Language } from '../../stores/useLanguageStore';
import { VerseThemeEntry } from '../../types';
import verseThemes from '../../data/verseThemes.json';

const allVerses = verseThemes as VerseThemeEntry[];

function getDailyVerse(): VerseThemeEntry {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return allVerses[dayOfYear % allVerses.length];
}

function getTranslation(verse: VerseThemeEntry, language: Language): string {
  if (language === 'hi') return verse.translation_hi || verse.translation;
  if (language === 'te') return verse.translation_te || verse.translation;
  return verse.translation;
}

interface DailyVerseCardProps {
  onPress?: (verse: VerseThemeEntry) => void;
  onShare?: (verse: VerseThemeEntry) => void;
}

export default function DailyVerseCard({ onPress, onShare }: DailyVerseCardProps) {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;
  const language = useLanguageStore((s) => s.language);
  const verse = getDailyVerse();
  const translation = getTranslation(verse, language);

  const bookmarks = useBookmarkStore((s) => s.bookmarks);
  const addVerseBookmark = useBookmarkStore((s) => s.addVerseBookmark);
  const removeVerseBookmark = useBookmarkStore((s) => s.removeVerseBookmark);
  const isBookmarked = bookmarks.some(
    (b) => b.type === 'verse' && b.verseId === verse.verse_id,
  );

  const toggleBookmark = () => {
    if (isBookmarked) {
      removeVerseBookmark(verse.verse_id);
    } else {
      addVerseBookmark(verse.verse_id);
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onPress?.(verse)}
      style={[
        styles.card,
        {
          backgroundColor: colors.verseCardBg,
          borderLeftColor: colors.secondary,
        },
      ]}
    >
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <Ionicons name="sunny-outline" size={18} color={colors.secondary} />
          <Text style={[styles.headerLabel, { color: colors.secondary }]}>
            Daily Verse
          </Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={() => onShare?.(verse)} activeOpacity={0.7}>
            <Ionicons name="share-social-outline" size={20} color={colors.secondary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={toggleBookmark} activeOpacity={0.7}>
            <Ionicons
              name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
              size={20}
              color={colors.secondary}
            />
          </TouchableOpacity>
        </View>
      </View>

      <Text style={[styles.chapterLabel, { color: colors.textSecondary }]}>
        Chapter {verse.chapter}, Verse {verse.verse}
      </Text>

      <Text style={[styles.translation, { color: colors.verseCardText }]}>
        "{translation}"
      </Text>

      <Text style={[styles.summary, { color: colors.textSecondary }]}>
        {verse.summary}
      </Text>

      <View style={styles.themeRow}>
        {verse.themes.map((theme) => (
          <View
            key={theme}
            style={[styles.themeChip, { backgroundColor: colors.secondary + '20' }]}
          >
            <Text style={[styles.themeText, { color: colors.secondary }]}>
              {theme}
            </Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BORDER_RADIUS.md,
    borderLeftWidth: 4,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  headerLabel: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.semiBold,
  },
  chapterLabel: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.medium,
    marginBottom: SPACING.sm,
  },
  translation: {
    fontSize: FONT_SIZE.bodyLarge,
    lineHeight: 24,
    fontFamily: FONTS.italic,
    marginBottom: SPACING.sm,
  },
  summary: {
    fontSize: FONT_SIZE.body,
    lineHeight: 20,
    marginBottom: SPACING.sm,
    fontFamily: FONTS.regular,
  },
  themeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
  },
  themeChip: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.full,
  },
  themeText: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.medium,
  },
});
