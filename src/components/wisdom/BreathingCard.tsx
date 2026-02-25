import React from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';

interface BreathingCardProps {
  onPress: () => void;
}

export default function BreathingCard({ onPress }: BreathingCardProps) {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: colors.primaryLight }]}>
        <Ionicons name="leaf-outline" size={22} color={colors.primary} />
      </View>
      <View style={styles.textArea}>
        <Text style={[styles.title, { color: colors.text }]}>
          Breathing Exercise
        </Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          4-7-8 technique — Calm your mind
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    marginBottom: SPACING.md,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  textArea: {
    flex: 1,
  },
  title: {
    fontSize: FONT_SIZE.bodyLarge,
    fontFamily: FONTS.semiBold,
  },
  subtitle: {
    fontSize: FONT_SIZE.caption,
    marginTop: 2,
    fontFamily: FONTS.regular,
  },
});
