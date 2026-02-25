import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';
import { useBookmarkStore } from '../../stores/useBookmarkStore';
import { useLanguageStore, Language } from '../../stores/useLanguageStore';
import { VerseThemeEntry } from '../../types';
import verseThemes from '../../data/verseThemes.json';

const allVerses = verseThemes as VerseThemeEntry[];
const ALL_THEMES = [...new Set(allVerses.flatMap((v) => v.themes))].sort();

function getTranslation(verse: VerseThemeEntry, language: Language): string {
  if (language === 'hi') return verse.translation_hi || verse.translation;
  if (language === 'te') return verse.translation_te || verse.translation;
  return verse.translation;
}

function ExplorerVerseCard({ verse, onPress, onShare }: { verse: VerseThemeEntry; onPress?: (verse: VerseThemeEntry) => void; onShare?: (verse: VerseThemeEntry) => void }) {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;
  const language = useLanguageStore((s) => s.language);
  const bookmarks = useBookmarkStore((s) => s.bookmarks);
  const addVerseBookmark = useBookmarkStore((s) => s.addVerseBookmark);
  const removeVerseBookmark = useBookmarkStore((s) => s.removeVerseBookmark);

  const isBookmarked = bookmarks.some(
    (b) => b.type === 'verse' && b.verseId === verse.verse_id,
  );
  const translation = getTranslation(verse, language);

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
      style={[styles.verseCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      <View style={styles.verseHeader}>
        <Text style={[styles.verseRef, { color: colors.textSecondary }]}>
          Chapter {verse.chapter}, Verse {verse.verse}
        </Text>
        <View style={styles.verseActions}>
          <TouchableOpacity onPress={() => onShare?.(verse)} activeOpacity={0.7}>
            <Ionicons name="share-social-outline" size={16} color={colors.textMuted} />
          </TouchableOpacity>
          <TouchableOpacity onPress={toggleBookmark} activeOpacity={0.7}>
            <Ionicons
              name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
              size={18}
              color={isBookmarked ? colors.secondary : colors.textMuted}
            />
          </TouchableOpacity>
        </View>
      </View>

      <Text style={[styles.verseTranslation, { color: colors.text }]} numberOfLines={3}>
        "{translation}"
      </Text>

      <Text style={[styles.verseSummary, { color: colors.textSecondary }]} numberOfLines={2}>
        {verse.summary}
      </Text>

      <View style={styles.verseThemes}>
        {verse.themes.map((theme) => (
          <View
            key={theme}
            style={[styles.smallChip, { backgroundColor: colors.primaryLight }]}
          >
            <Text style={[styles.smallChipText, { color: colors.primary }]}>
              {theme}
            </Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );
}

interface GitaExplorerProps {
  onVersePress?: (verse: VerseThemeEntry) => void;
  onShareVerse?: (verse: VerseThemeEntry) => void;
}

export default function GitaExplorer({ onVersePress, onShareVerse }: GitaExplorerProps) {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);

  const filteredVerses = useMemo(() => {
    return selectedTheme
      ? allVerses.filter((v) => v.themes.includes(selectedTheme))
      : allVerses;
  }, [selectedTheme]);

  const groupedByChapter = useMemo(() => {
    const groups: Record<number, VerseThemeEntry[]> = {};
    for (const verse of filteredVerses) {
      if (!groups[verse.chapter]) groups[verse.chapter] = [];
      groups[verse.chapter].push(verse);
    }
    return groups;
  }, [filteredVerses]);

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>
        Gita Explorer
      </Text>

      {/* Theme filter chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
        style={styles.filterScroll}
      >
        <TouchableOpacity
          onPress={() => setSelectedTheme(null)}
          activeOpacity={0.7}
          style={[
            styles.filterChip,
            {
              backgroundColor: selectedTheme === null ? colors.primary : colors.surface,
              borderColor: selectedTheme === null ? colors.primary : colors.border,
            },
          ]}
        >
          <Text
            style={[
              styles.filterChipText,
              { color: selectedTheme === null ? colors.textOnPrimary : colors.textSecondary },
            ]}
          >
            All
          </Text>
        </TouchableOpacity>
        {ALL_THEMES.map((theme) => (
          <TouchableOpacity
            key={theme}
            onPress={() => setSelectedTheme(theme === selectedTheme ? null : theme)}
            activeOpacity={0.7}
            style={[
              styles.filterChip,
              {
                backgroundColor: selectedTheme === theme ? colors.primary : colors.surface,
                borderColor: selectedTheme === theme ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.filterChipText,
                { color: selectedTheme === theme ? colors.textOnPrimary : colors.textSecondary },
              ]}
            >
              {theme}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Verse list grouped by chapter */}
      {Object.entries(groupedByChapter)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([chapter, verses]) => (
          <View key={chapter}>
            <Text style={[styles.chapterHeader, { color: colors.text }]}>
              Chapter {chapter}
            </Text>
            {verses.map((verse) => (
              <ExplorerVerseCard key={verse.verse_id} verse={verse} onPress={onVersePress} onShare={onShareVerse} />
            ))}
          </View>
        ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.subtitle,
    fontFamily: FONTS.bold,
    marginBottom: SPACING.sm,
  },
  filterScroll: {
    marginBottom: SPACING.md,
  },
  filterRow: {
    gap: SPACING.sm,
    paddingRight: SPACING.md,
  },
  filterChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
  },
  filterChipText: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.medium,
  },
  chapterHeader: {
    fontSize: FONT_SIZE.bodyLarge,
    fontFamily: FONTS.semiBold,
    marginTop: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  verseCard: {
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  verseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  verseActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  verseRef: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.medium,
  },
  verseTranslation: {
    fontSize: FONT_SIZE.body,
    lineHeight: 20,
    fontFamily: FONTS.italic,
    marginBottom: SPACING.xs,
  },
  verseSummary: {
    fontSize: FONT_SIZE.caption,
    lineHeight: 18,
    marginBottom: SPACING.sm,
    fontFamily: FONTS.regular,
  },
  verseThemes: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
  },
  smallChip: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.full,
  },
  smallChipText: {
    fontSize: 11,
    fontFamily: FONTS.medium,
  },
});
