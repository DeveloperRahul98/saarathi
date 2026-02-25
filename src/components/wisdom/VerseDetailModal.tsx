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
import { useLanguageStore, Language } from '../../stores/useLanguageStore';
import { VerseThemeEntry } from '../../types';

interface VerseDetailModalProps {
  visible: boolean;
  verse: VerseThemeEntry | null;
  onClose: () => void;
  onShare?: (verse: VerseThemeEntry) => void;
}

const LANGUAGE_OPTIONS: { key: Language; label: string }[] = [
  { key: 'en', label: 'English' },
  { key: 'hi', label: 'Hindi' },
  { key: 'te', label: 'Telugu' },
];

function getTranslation(verse: VerseThemeEntry, language: Language): string {
  if (language === 'hi') return verse.translation_hi || verse.translation;
  if (language === 'te') return verse.translation_te || verse.translation;
  return verse.translation;
}

export default function VerseDetailModal({ visible, verse, onClose, onShare }: VerseDetailModalProps) {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;
  const insets = useSafeAreaInsets();
  const language = useLanguageStore((s) => s.language);
  const setLanguage = useLanguageStore((s) => s.setLanguage);

  if (!verse) return null;

  const translation = getTranslation(verse, language);

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="fullScreen">
      <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: colors.divider }]}>
          <View style={styles.headerLeft}>
            <Ionicons name="book-outline" size={22} color={colors.primary} />
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              Verse Detail
            </Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={() => verse && onShare?.(verse)}
              style={[styles.closeBtn, { backgroundColor: colors.surface }]}
              activeOpacity={0.7}
            >
              <Ionicons name="share-social-outline" size={20} color={colors.text} />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: colors.surface }]}
              activeOpacity={0.7}
            >
              <Ionicons name="close" size={22} color={colors.text} />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Chapter and Verse */}
          <Text style={[styles.verseRef, { color: colors.primary }]}>
            Chapter {verse.chapter}, Verse {verse.verse}
          </Text>

          {/* Language Toggle */}
          <View style={styles.langRow}>
            {LANGUAGE_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt.key}
                onPress={() => setLanguage(opt.key)}
                activeOpacity={0.7}
                style={[
                  styles.langPill,
                  {
                    backgroundColor: language === opt.key ? colors.primary : colors.surface,
                    borderColor: language === opt.key ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.langPillText,
                    {
                      color: language === opt.key ? colors.textOnPrimary : colors.textSecondary,
                    },
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Translation */}
          <View style={[styles.translationCard, { backgroundColor: colors.verseCardBg, borderLeftColor: colors.secondary }]}>
            <Text style={[styles.translationLabel, { color: colors.secondary }]}>
              Translation
            </Text>
            <Text style={[styles.translationText, { color: colors.verseCardText }]}>
              "{translation}"
            </Text>
          </View>

          {/* Summary */}
          <View style={[styles.summaryCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.summaryLabel, { color: colors.textMuted }]}>
              What it means
            </Text>
            <Text style={[styles.summaryText, { color: colors.text }]}>
              {verse.summary}
            </Text>
          </View>

          {/* Themes */}
          <Text style={[styles.themesLabel, { color: colors.textMuted }]}>
            Themes
          </Text>
          <View style={styles.themeRow}>
            {verse.themes.map((theme) => (
              <View
                key={theme}
                style={[styles.themeChip, { backgroundColor: colors.primaryLight }]}
              >
                <Text style={[styles.themeText, { color: colors.primary }]}>
                  {theme}
                </Text>
              </View>
            ))}
          </View>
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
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
  verseRef: {
    fontSize: FONT_SIZE.title,
    fontFamily: FONTS.bold,
    marginBottom: SPACING.md,
  },
  langRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  langPill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
  },
  langPillText: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.medium,
  },
  translationCard: {
    borderRadius: BORDER_RADIUS.md,
    borderLeftWidth: 4,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  translationLabel: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.semiBold,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: SPACING.sm,
  },
  translationText: {
    fontSize: FONT_SIZE.subtitle,
    lineHeight: 30,
    fontFamily: FONTS.regular,
  },
  summaryCard: {
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
  },
  summaryLabel: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.semiBold,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: SPACING.sm,
  },
  summaryText: {
    fontSize: FONT_SIZE.bodyLarge,
    lineHeight: 26,
    fontFamily: FONTS.regular,
  },
  themesLabel: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.semiBold,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: SPACING.sm,
  },
  themeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  themeChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    borderRadius: BORDER_RADIUS.full,
  },
  themeText: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.medium,
  },
});
