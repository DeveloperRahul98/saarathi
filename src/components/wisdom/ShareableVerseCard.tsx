import React, { forwardRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FONTS } from '../../constants/theme';
import { VerseThemeEntry } from '../../types';
import { Language } from '../../stores/useLanguageStore';

interface ShareableVerseCardProps {
  verse: VerseThemeEntry;
  isDark: boolean;
  language: Language;
}

function getTranslation(verse: VerseThemeEntry, language: Language): string {
  if (language === 'hi') return verse.translation_hi || verse.translation;
  if (language === 'te') return verse.translation_te || verse.translation;
  return verse.translation;
}

const LIGHT_GRADIENT = ['#FFF5EB', '#F2D4A0', '#F2A65A'] as const;
const DARK_GRADIENT = ['#1A2A38', '#151C23', '#0E1318'] as const;

const ShareableVerseCard = forwardRef<View, ShareableVerseCardProps>(
  ({ verse, isDark, language }, ref) => {
    const translation = getTranslation(verse, language);
    const gradientColors = isDark ? [...DARK_GRADIENT] : [...LIGHT_GRADIENT];

    const textColor = isDark ? '#E4EAF0' : '#2B3A4A';
    const accentColor = isDark ? '#F2A65A' : '#5B8FB9';
    const subtleColor = isDark ? '#9BB0C0' : '#5E7181';
    const chipBg = isDark ? 'rgba(242, 166, 90, 0.2)' : 'rgba(91, 143, 185, 0.15)';

    return (
      <View ref={ref} style={styles.wrapper} collapsable={false}>
        <LinearGradient colors={gradientColors} style={styles.card}>
          {/* Decorative top accent */}
          <View style={[styles.accentLine, { backgroundColor: accentColor }]} />

          {/* Verse reference */}
          <Text style={[styles.verseRef, { color: accentColor }]}>
            Bhagavad Gita
          </Text>
          <Text style={[styles.chapterVerse, { color: subtleColor }]}>
            Chapter {verse.chapter}, Verse {verse.verse}
          </Text>

          {/* Divider */}
          <View style={[styles.divider, { backgroundColor: accentColor + '40' }]} />

          {/* Translation */}
          <Text style={[styles.translation, { color: textColor }]}>
            "{translation}"
          </Text>

          {/* Summary */}
          <Text style={[styles.summary, { color: subtleColor }]}>
            {verse.summary}
          </Text>

          {/* Theme chips */}
          <View style={styles.themeRow}>
            {verse.themes.map((theme) => (
              <View key={theme} style={[styles.themeChip, { backgroundColor: chipBg }]}>
                <Text style={[styles.themeText, { color: accentColor }]}>
                  {theme}
                </Text>
              </View>
            ))}
          </View>

          {/* Branding */}
          <View style={styles.brandingRow}>
            <View style={[styles.brandingDivider, { backgroundColor: accentColor + '30' }]} />
            <Text style={[styles.brandingText, { color: subtleColor }]}>
              Saarathi — Your Spiritual Companion
            </Text>
          </View>
        </LinearGradient>
      </View>
    );
  },
);

ShareableVerseCard.displayName = 'ShareableVerseCard';

export default ShareableVerseCard;

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: -9999,
    top: -9999,
    width: 360,
    opacity: 1,
  },
  card: {
    width: 360,
    minHeight: 640,
    paddingHorizontal: 32,
    paddingVertical: 48,
    justifyContent: 'center',
  },
  accentLine: {
    width: 40,
    height: 3,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 24,
  },
  verseRef: {
    fontSize: 20,
    fontFamily: FONTS.bold,
    textAlign: 'center',
    letterSpacing: 1,
  },
  chapterVerse: {
    fontSize: 13,
    fontFamily: FONTS.medium,
    textAlign: 'center',
    marginTop: 4,
    letterSpacing: 0.5,
  },
  divider: {
    height: 1,
    marginVertical: 24,
    marginHorizontal: 40,
  },
  translation: {
    fontSize: 18,
    lineHeight: 30,
    fontFamily: FONTS.italic,
    textAlign: 'center',
    marginBottom: 16,
  },
  summary: {
    fontSize: 13,
    lineHeight: 20,
    fontFamily: FONTS.regular,
    textAlign: 'center',
    marginBottom: 24,
  },
  themeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 32,
  },
  themeChip: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
  },
  themeText: {
    fontSize: 11,
    fontFamily: FONTS.medium,
  },
  brandingRow: {
    alignItems: 'center',
    marginTop: 'auto',
  },
  brandingDivider: {
    height: 1,
    width: '60%',
    marginBottom: 12,
  },
  brandingText: {
    fontSize: 11,
    fontFamily: FONTS.medium,
    letterSpacing: 0.5,
  },
});
