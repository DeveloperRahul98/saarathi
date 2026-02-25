import React, { useState, useRef, useCallback } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeStore } from '../../src/stores/useThemeStore';
import { useLanguageStore, Language } from '../../src/stores/useLanguageStore';
import { COLORS, SPACING, FONT_SIZE, FONTS, BORDER_RADIUS } from '../../src/constants/theme';
import { VerseThemeEntry } from '../../src/types';
import DailyVerseCard from '../../src/components/wisdom/DailyVerseCard';
import BreathingCard from '../../src/components/wisdom/BreathingCard';
import GitaExplorer from '../../src/components/wisdom/GitaExplorer';
import BookmarksSection from '../../src/components/wisdom/BookmarksSection';
import BreathingExercise from '../../src/components/wisdom/BreathingExercise';
import VerseDetailModal from '../../src/components/wisdom/VerseDetailModal';
import ShareableVerseCard from '../../src/components/wisdom/ShareableVerseCard';
import { shareVerseCard } from '../../src/utils/shareVerse';

const LANGUAGE_OPTIONS: { key: Language; label: string }[] = [
  { key: 'en', label: 'English' },
  { key: 'hi', label: 'Hindi' },
  { key: 'te', label: 'Telugu' },
];

export default function WisdomScreen() {
  const [showBreathing, setShowBreathing] = useState(false);
  const [selectedVerse, setSelectedVerse] = useState<VerseThemeEntry | null>(null);
  const [shareVerse, setShareVerse] = useState<VerseThemeEntry | null>(null);
  const shareRef = useRef<View>(null);
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;
  const insets = useSafeAreaInsets();
  const language = useLanguageStore((s) => s.language);
  const setLanguage = useLanguageStore((s) => s.setLanguage);

  const handleShare = useCallback((verse: VerseThemeEntry) => {
    setShareVerse(verse);
    // Small delay to let the hidden card render before capturing
    setTimeout(() => {
      shareVerseCard(shareRef).then(() => setShareVerse(null));
    }, 100);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + SPACING.md },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.header, { color: colors.text }]}>Wisdom</Text>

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

        <DailyVerseCard
          onPress={(verse) => setSelectedVerse(verse)}
          onShare={handleShare}
        />

        <BreathingCard onPress={() => setShowBreathing(true)} />

        <GitaExplorer
          onVersePress={(verse) => setSelectedVerse(verse)}
          onShareVerse={handleShare}
        />

        <BookmarksSection />
      </ScrollView>

      <BreathingExercise
        visible={showBreathing}
        onClose={() => setShowBreathing(false)}
      />

      <VerseDetailModal
        visible={selectedVerse !== null}
        verse={selectedVerse}
        onClose={() => setSelectedVerse(null)}
        onShare={handleShare}
      />

      {/* Hidden shareable card for capture */}
      {shareVerse && (
        <ShareableVerseCard
          ref={shareRef}
          verse={shareVerse}
          isDark={isDark}
          language={language}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.xl,
  },
  header: {
    fontSize: FONT_SIZE.title,
    fontFamily: FONTS.bold,
    marginBottom: SPACING.sm,
  },
  langRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  langPill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
  },
  langPillText: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.medium,
  },
});
