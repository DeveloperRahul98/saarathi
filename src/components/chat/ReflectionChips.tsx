import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';
import { getPromptsForNow } from '../../constants/reflectionPrompts';

interface ReflectionChipsProps {
  onChipPress: (text: string) => void;
}

export default function ReflectionChips({ onChipPress }: ReflectionChipsProps) {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;
  const prompts = useMemo(() => getPromptsForNow(), []);

  return (
    <View style={styles.container}>
      {prompts.map((prompt) => (
        <TouchableOpacity
          key={prompt}
          onPress={() => onChipPress(prompt)}
          activeOpacity={0.7}
          style={[
            styles.chip,
            {
              backgroundColor: colors.primaryLight,
              borderColor: colors.border,
            },
          ]}
        >
          <Text style={[styles.chipText, { color: colors.primary }]} numberOfLines={1}>
            {prompt}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
  },
  chipText: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.medium,
  },
});
