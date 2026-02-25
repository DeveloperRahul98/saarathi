import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';
import { MOODS } from '../../constants/moods';
import { JournalEntry } from '../../stores/useJournalStore';

interface MoodTrendProps {
  entries: JournalEntry[];
}

type Period = 7 | 30;

function getMoodCounts(entries: JournalEntry[], days: number): Record<string, number> {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  const cutoffStr = cutoff.toISOString().split('T')[0];

  const counts: Record<string, number> = {};
  for (const entry of entries) {
    if (entry.date >= cutoffStr) {
      for (const mood of entry.moods) {
        counts[mood] = (counts[mood] || 0) + 1;
      }
    }
  }
  return counts;
}

export default function MoodTrend({ entries }: MoodTrendProps) {
  const [period, setPeriod] = useState<Period>(7);
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;

  const counts = getMoodCounts(entries, period);
  const maxCount = Math.max(...Object.values(counts), 1);
  const sortedMoods = MOODS.filter((m) => counts[m.label])
    .sort((a, b) => (counts[b.label] || 0) - (counts[a.label] || 0));

  if (sortedMoods.length === 0) {
    return (
      <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>Mood Trends</Text>
        <Text style={[styles.emptyText, { color: colors.textMuted }]}>
          Start journaling to see your mood trends here
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.title, { color: colors.text }]}>Mood Trends</Text>
        <View style={styles.periodToggle}>
          {([7, 30] as Period[]).map((p) => (
            <TouchableOpacity
              key={p}
              onPress={() => setPeriod(p)}
              activeOpacity={0.7}
              style={[
                styles.periodBtn,
                {
                  backgroundColor: period === p ? colors.primary : colors.background,
                  borderColor: period === p ? colors.primary : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.periodText,
                  { color: period === p ? colors.textOnPrimary : colors.textSecondary },
                ]}
              >
                {p}d
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {sortedMoods.map((mood) => {
        const count = counts[mood.label] || 0;
        const barWidth = `${(count / maxCount) * 100}%` as const;
        return (
          <View key={mood.label} style={styles.barRow}>
            <Text style={styles.barEmoji}>{mood.emoji}</Text>
            <Text style={[styles.barLabel, { color: colors.textSecondary }]}>
              {mood.label}
            </Text>
            <View style={[styles.barTrack, { backgroundColor: colors.background }]}>
              <View
                style={[
                  styles.barFill,
                  { width: barWidth, backgroundColor: colors.primary },
                ]}
              />
            </View>
            <Text style={[styles.barCount, { color: colors.textMuted }]}>{count}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: FONT_SIZE.bodyLarge,
    fontFamily: FONTS.semiBold,
  },
  periodToggle: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  periodBtn: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
  },
  periodText: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.medium,
  },
  barRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  barEmoji: {
    fontSize: 16,
    width: 22,
  },
  barLabel: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.medium,
    width: 60,
  },
  barTrack: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 4,
  },
  barCount: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.medium,
    width: 20,
    textAlign: 'right',
  },
  emptyText: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.regular,
    textAlign: 'center',
    paddingVertical: SPACING.md,
  },
});
