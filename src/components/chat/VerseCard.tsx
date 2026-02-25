import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { VerseReference } from '../../types';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';

interface VerseCardProps {
  verse: VerseReference;
}

export default function VerseCard({ verse }: VerseCardProps) {
  const [showSanskrit, setShowSanskrit] = useState(false);
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.verseCardBg,
          borderLeftColor: colors.verseCardBorder,
        },
      ]}
    >
      <View style={styles.header}>
        <Ionicons name="book-outline" size={16} color={colors.verseCardBorder} />
        <Text style={[styles.reference, { color: colors.verseCardBorder }]}>
          Bhagavad Gita {verse.chapter}.{verse.verse}
        </Text>
      </View>

      <Text style={[styles.translation, { color: colors.verseCardText }]}>
        "{verse.translation}"
      </Text>

      {verse.sanskrit ? (
        <TouchableOpacity
          onPress={() => setShowSanskrit(!showSanskrit)}
          style={styles.toggleButton}
          activeOpacity={0.7}
        >
          <Text style={[styles.toggleText, { color: colors.verseCardBorder }]}>
            {showSanskrit ? 'Hide Sanskrit' : 'Show Sanskrit'}
          </Text>
          <Ionicons
            name={showSanskrit ? 'chevron-up' : 'chevron-down'}
            size={14}
            color={colors.verseCardBorder}
          />
        </TouchableOpacity>
      ) : null}

      {showSanskrit && verse.sanskrit ? (
        <View style={[styles.sanskritBox, { backgroundColor: colors.background }]}>
          <Text style={[styles.sanskritText, { color: colors.textSecondary }]}>
            {verse.sanskrit}
          </Text>
          {verse.transliteration ? (
            <Text style={[styles.transliteration, { color: colors.textMuted }]}>
              {verse.transliteration}
            </Text>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderLeftWidth: 3,
    borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.sm + 2,
    marginTop: SPACING.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: SPACING.xs,
  },
  reference: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.semiBold,
  },
  translation: {
    fontSize: FONT_SIZE.body,
    lineHeight: 20,
    fontFamily: FONTS.italic,
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: SPACING.sm,
  },
  toggleText: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.medium,
  },
  sanskritBox: {
    marginTop: SPACING.xs,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
  },
  sanskritText: {
    fontSize: FONT_SIZE.body,
    lineHeight: 22,
    fontFamily: FONTS.regular,
  },
  transliteration: {
    fontSize: FONT_SIZE.caption,
    marginTop: SPACING.xs,
    fontFamily: FONTS.italic,
  },
});
