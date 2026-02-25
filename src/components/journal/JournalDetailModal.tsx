import React from 'react';
import {
  View,
  Text,
  Modal,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';
import { MOODS } from '../../constants/moods';
import { JournalEntry } from '../../stores/useJournalStore';

interface JournalDetailModalProps {
  visible: boolean;
  entry: JournalEntry | null;
  onClose: () => void;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function JournalDetailModal({ visible, entry, onClose }: JournalDetailModalProps) {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;
  const insets = useSafeAreaInsets();

  if (!entry) return null;

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="fullScreen">
      <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: colors.divider }]}>
          <View style={styles.headerLeft}>
            <Ionicons name="journal-outline" size={22} color={colors.primary} />
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              Journal Entry
            </Text>
          </View>
          <TouchableOpacity
            onPress={onClose}
            style={[styles.closeBtn, { backgroundColor: colors.surface }]}
            activeOpacity={0.7}
          >
            <Ionicons name="close" size={22} color={colors.text} />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Date */}
          <Text style={[styles.date, { color: colors.primary }]}>
            {formatDate(entry.date)}
          </Text>

          {/* Moods */}
          {entry.moods.length > 0 && (
            <>
              <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
                Feeling
              </Text>
              <View style={styles.moodRow}>
                {entry.moods.map((moodLabel) => {
                  const mood = MOODS.find((m) => m.label === moodLabel);
                  return (
                    <View
                      key={moodLabel}
                      style={[styles.moodChip, { backgroundColor: colors.primaryLight }]}
                    >
                      <Text style={styles.moodEmoji}>{mood?.emoji ?? ''}</Text>
                      <Text style={[styles.moodText, { color: colors.primary }]}>
                        {moodLabel}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </>
          )}

          {/* Reflection */}
          {entry.reflection ? (
            <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
                Reflection
              </Text>
              <Text style={[styles.bodyText, { color: colors.text }]}>
                {entry.reflection}
              </Text>
            </View>
          ) : null}

          {/* Gratitude */}
          {entry.gratitude ? (
            <View style={[styles.card, { backgroundColor: colors.verseCardBg, borderColor: colors.secondary + '40' }]}>
              <View style={styles.gratitudeHeader}>
                <Ionicons name="heart" size={16} color={colors.secondary} />
                <Text style={[styles.sectionLabel, { color: colors.secondary, marginBottom: 0 }]}>
                  Grateful For
                </Text>
              </View>
              <Text style={[styles.bodyText, { color: colors.verseCardText }]}>
                {entry.gratitude}
              </Text>
            </View>
          ) : null}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  headerTitle: {
    fontSize: FONT_SIZE.subtitle,
    fontFamily: FONTS.semiBold,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  date: {
    fontSize: FONT_SIZE.title,
    fontFamily: FONTS.bold,
    marginBottom: SPACING.lg,
  },
  sectionLabel: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.semiBold,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: SPACING.sm,
  },
  moodRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  moodChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.xs + 2,
    borderRadius: BORDER_RADIUS.full,
    gap: 5,
  },
  moodEmoji: {
    fontSize: 16,
  },
  moodText: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.medium,
  },
  card: {
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  bodyText: {
    fontSize: FONT_SIZE.bodyLarge,
    lineHeight: 26,
    fontFamily: FONTS.regular,
  },
  gratitudeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
  },
});
