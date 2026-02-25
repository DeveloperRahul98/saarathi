import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';
import { MOODS } from '../../constants/moods';
import { JournalEntry } from '../../stores/useJournalStore';

interface JournalEntryCardProps {
  entry: JournalEntry;
  onPress: (entry: JournalEntry) => void;
  onDelete: (id: string) => void;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

function getMoodEmojis(moodLabels: string[]): string {
  return moodLabels
    .map((label) => MOODS.find((m) => m.label === label)?.emoji ?? '')
    .join(' ');
}

export default function JournalEntryCard({ entry, onPress, onDelete }: JournalEntryCardProps) {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onPress(entry)}
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      <View style={styles.headerRow}>
        <View>
          <Text style={[styles.date, { color: colors.text }]}>
            {formatDate(entry.date)}
          </Text>
          {entry.moods.length > 0 && (
            <Text style={styles.moodEmojis}>{getMoodEmojis(entry.moods)}</Text>
          )}
        </View>
        <TouchableOpacity onPress={() => onDelete(entry.id)} activeOpacity={0.7}>
          <Ionicons name="trash-outline" size={16} color={colors.textMuted} />
        </TouchableOpacity>
      </View>

      {entry.reflection ? (
        <Text style={[styles.reflection, { color: colors.textSecondary }]} numberOfLines={3}>
          {entry.reflection}
        </Text>
      ) : null}

      {entry.gratitude ? (
        <View style={[styles.gratitudeRow, { backgroundColor: colors.primaryLight }]}>
          <Ionicons name="heart" size={12} color={colors.primary} />
          <Text style={[styles.gratitudeText, { color: colors.primary }]} numberOfLines={2}>
            {entry.gratitude}
          </Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.xs,
  },
  date: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.semiBold,
  },
  moodEmojis: {
    fontSize: 16,
    marginTop: 2,
  },
  reflection: {
    fontSize: FONT_SIZE.body,
    lineHeight: 20,
    fontFamily: FONTS.regular,
    marginBottom: SPACING.xs,
  },
  gratitudeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs + 2,
    borderRadius: BORDER_RADIUS.sm,
    marginTop: SPACING.xs,
  },
  gratitudeText: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.medium,
    flex: 1,
  },
});
