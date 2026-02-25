import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MOODS, MoodLabel } from '../../constants/moods';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';

interface MoodSelectorProps {
  selected: string[];
  onToggle: (mood: MoodLabel) => void;
}

export default function MoodSelector({ selected, onToggle }: MoodSelectorProps) {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>
        How are you feeling? (pick all that apply)
      </Text>
      <View style={styles.grid}>
        {MOODS.map((mood) => {
          const isSelected = selected.includes(mood.label);
          return (
            <TouchableOpacity
              key={mood.label}
              onPress={() => onToggle(mood.label)}
              activeOpacity={0.7}
              style={[
                styles.chip,
                {
                  backgroundColor: isSelected ? colors.primary : colors.surface,
                  borderColor: isSelected ? colors.primary : colors.border,
                },
              ]}
            >
              <Text style={styles.emoji}>{mood.emoji}</Text>
              <Text
                style={[
                  styles.chipText,
                  { color: isSelected ? colors.textOnPrimary : colors.text },
                ]}
              >
                {mood.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    fontSize: FONT_SIZE.body,
    marginBottom: SPACING.sm,
    textAlign: 'center',
    fontFamily: FONTS.regular,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.xs + 2,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    gap: 5,
  },
  emoji: {
    fontSize: 16,
  },
  chipText: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.medium,
  },
});
