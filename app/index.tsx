import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Redirect, router } from 'expo-router';
import { useUserStore } from '../src/stores/useUserStore';
import MoodSelector from '../src/components/onboarding/MoodSelector';
import { MoodLabel } from '../src/constants/moods';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../src/constants/theme';
import { useThemeStore } from '../src/stores/useThemeStore';
import BackgroundPattern from '../src/components/common/BackgroundPattern';

const APP_FEATURES = [
  { icon: 'chatbubble-ellipses-outline' as const, title: 'AI Chat' },
  { icon: 'book-outline' as const, title: 'Gita Explorer' },
  { icon: 'leaf-outline' as const, title: 'Breathing' },
  { icon: 'bookmark-outline' as const, title: 'Bookmarks' },
];

export default function WelcomeScreen() {
  const [name, setName] = useState('');
  const [moods, setMoods] = useState<MoodLabel[]>([]);
  const { hasOnboarded, setName: saveName, setMoods: saveMoods, setOnboarded } = useUserStore();
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;

  const handleToggleMood = (mood: MoodLabel) => {
    setMoods((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood]
    );
  };

  const handleStart = () => {
    if (!name.trim()) return;
    saveName(name.trim());
    saveMoods(moods);
    setOnboarded();
  };

  if (hasOnboarded) {
    return <Redirect href="/(main)/chat" />;
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <BackgroundPattern />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View style={[styles.logoWrap, { backgroundColor: isDark ? '#2A2F38' : '#FFFFFF' }]}>
            <Image
              source={
                isDark
                  ? require('../assets/logodark.png')
                  : require('../assets/logolight.png')
              }
              style={styles.logo}
              resizeMode="cover"
            />
          </View>
          <Text style={[styles.title, { color: colors.text }]}>Saarathi</Text>
          <Text style={[styles.tagline, { color: colors.textSecondary }]}>
            Your guide through life's battles
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={[styles.label, { color: colors.textSecondary }]}>
            What should I call you?
          </Text>
          <TextInput
            key={name ? 'has-text' : 'empty'}
            style={[
              styles.input,
              {
                backgroundColor: colors.surface,
                color: colors.text,
                borderColor: colors.border,
              },
            ]}
            placeholder="Enter your name"
            placeholderTextColor={colors.textMuted}
            value={name}
            onChangeText={setName}
            maxLength={30}
            autoFocus
          />

          <View style={{ marginTop: SPACING.md }}>
            <MoodSelector selected={moods} onToggle={handleToggleMood} />
          </View>
        </View>

        {/* Feature Highlights */}
        <View style={styles.featuresSection}>
          <Text style={[styles.featuresLabel, { color: colors.textSecondary }]}>
            What Saarathi offers
          </Text>
          <View style={styles.featuresGrid}>
            {APP_FEATURES.map((feature) => (
              <View key={feature.title} style={[styles.featureCell, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <Ionicons name={feature.icon} size={18} color={colors.primary} />
                <Text style={[styles.featureCellText, { color: colors.text }]}>
                  {feature.title}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: name.trim() ? colors.primary : colors.border,
            },
          ]}
          onPress={handleStart}
          disabled={!name.trim()}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.buttonText,
              {
                color: name.trim() ? colors.textOnPrimary : colors.textMuted,
              },
            ]}
          >
            Begin Your Journey
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
  },
  hero: {
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  logoWrap: {
    width: 88,
    height: 88,
    borderRadius: 24,
    marginBottom: SPACING.sm,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  logo: {
    width: 88,
    height: 88,
  },
  title: {
    fontSize: FONT_SIZE.hero,
    fontFamily: FONTS.bold,
    marginBottom: SPACING.xs,
  },
  tagline: {
    fontSize: FONT_SIZE.bodyLarge,
    fontFamily: FONTS.regular,
  },
  form: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: FONT_SIZE.body,
    marginBottom: SPACING.sm,
    textAlign: 'center',
    fontFamily: FONTS.regular,
  },
  input: {
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    fontSize: FONT_SIZE.bodyLarge,
    borderWidth: 1,
    textAlign: 'center',
    fontFamily: FONTS.regular,
  },
  featuresSection: {
    marginBottom: SPACING.lg,
  },
  featuresLabel: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.medium,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: SPACING.sm,
  },
  featureCell: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs + 2,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    gap: 6,
  },
  featureCellText: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.medium,
  },
  button: {
    height: 48,
    borderRadius: BORDER_RADIUS.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: FONT_SIZE.bodyLarge,
    fontFamily: FONTS.semiBold,
  },
});
