import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../../constants/theme';
import { MOODS, MoodLabel } from '../../constants/moods';
import { useThemeStore } from '../../stores/useThemeStore';

interface JournalEntryFormProps {
  moods: string[];
  reflection: string;
  gratitude: string;
  onToggleMood: (mood: MoodLabel) => void;
  onReflectionChange: (text: string) => void;
  onGratitudeChange: (text: string) => void;
  onSave: () => void;
  isEditing: boolean;
}

export default function JournalEntryForm({
  moods,
  reflection,
  gratitude,
  onToggleMood,
  onReflectionChange,
  onGratitudeChange,
  onSave,
  isEditing,
}: JournalEntryFormProps) {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;

  const canSave = moods.length > 0 || reflection.trim() || gratitude.trim();

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      {/* Mood Selection */}
      <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
        How are you feeling today?
      </Text>
      <View style={styles.moodGrid}>
        {MOODS.map((mood) => {
          const isSelected = moods.includes(mood.label);
          return (
            <TouchableOpacity
              key={mood.label}
              onPress={() => onToggleMood(mood.label)}
              activeOpacity={0.7}
              style={[
                styles.moodChip,
                {
                  backgroundColor: isSelected ? colors.primary : colors.background,
                  borderColor: isSelected ? colors.primary : colors.border,
                },
              ]}
            >
              <Text style={styles.moodEmoji}>{mood.emoji}</Text>
              <Text
                style={[
                  styles.moodText,
                  { color: isSelected ? colors.textOnPrimary : colors.text },
                ]}
              >
                {mood.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Reflection */}
      <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
        Reflect on your day
      </Text>
      <TextInput
        style={[
          styles.textArea,
          {
            backgroundColor: colors.background,
            color: colors.text,
            borderColor: colors.border,
          },
        ]}
        placeholder="What's on your mind today?"
        placeholderTextColor={colors.textMuted}
        value={reflection}
        onChangeText={onReflectionChange}
        multiline
        textAlignVertical="top"
      />

      {/* Gratitude */}
      <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
        What are you grateful for?
      </Text>
      <TextInput
        style={[
          styles.textArea,
          styles.textAreaSmall,
          {
            backgroundColor: colors.background,
            color: colors.text,
            borderColor: colors.border,
          },
        ]}
        placeholder="I'm grateful for..."
        placeholderTextColor={colors.textMuted}
        value={gratitude}
        onChangeText={onGratitudeChange}
        multiline
        textAlignVertical="top"
      />

      {/* Save Button */}
      <TouchableOpacity
        onPress={onSave}
        disabled={!canSave}
        activeOpacity={0.8}
        style={[
          styles.saveBtn,
          {
            backgroundColor: canSave ? colors.primary : colors.border,
          },
        ]}
      >
        <Ionicons
          name={isEditing ? 'checkmark-circle' : 'add-circle'}
          size={20}
          color={canSave ? colors.textOnPrimary : colors.textMuted}
        />
        <Text
          style={[
            styles.saveBtnText,
            { color: canSave ? colors.textOnPrimary : colors.textMuted },
          ]}
        >
          {isEditing ? 'Update Entry' : 'Save Entry'}
        </Text>
      </TouchableOpacity>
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
  sectionLabel: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.semiBold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: SPACING.sm,
    marginTop: SPACING.sm,
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  moodChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.xs + 2,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    gap: 5,
  },
  moodEmoji: {
    fontSize: 16,
  },
  moodText: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.medium,
  },
  textArea: {
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.sm,
    padding: SPACING.sm,
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.regular,
    minHeight: 100,
    lineHeight: 22,
    marginBottom: SPACING.sm,
  },
  textAreaSmall: {
    minHeight: 60,
  },
  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.sm + 2,
    borderRadius: BORDER_RADIUS.md,
    marginTop: SPACING.sm,
  },
  saveBtnText: {
    fontSize: FONT_SIZE.bodyLarge,
    fontFamily: FONTS.semiBold,
  },
});
