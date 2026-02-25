import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';

const THINKING_PHRASES = [
  'Reflecting on your words',
  'Pondering deeply',
  'Gathering wisdom',
  'Contemplating',
  'Seeking clarity',
  'Finding the right words',
  'Meditating on this',
  'Channeling inner wisdom',
  'Searching for guidance',
  'Connecting the threads',
];

export default function TypingIndicator() {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;

  const [phraseIndex, setPhraseIndex] = useState(
    () => Math.floor(Math.random() * THINKING_PHRASES.length)
  );
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const dotCount = useRef(new Animated.Value(0)).current;
  const [dots, setDots] = useState('');

  // Fade in on mount and cycle phrases
  useEffect(() => {
    // Fade in first phrase
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();

    const interval = setInterval(() => {
      // Fade out
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        // Change phrase
        setPhraseIndex((prev) => {
          let next = Math.floor(Math.random() * THINKING_PHRASES.length);
          while (next === prev) {
            next = Math.floor(Math.random() * THINKING_PHRASES.length);
          }
          return next;
        });
        // Fade in
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }).start();
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [fadeAnim]);

  // Animate dots: . → .. → ... → (repeat)
  useEffect(() => {
    let step = 0;
    const interval = setInterval(() => {
      step = (step + 1) % 4;
      setDots('.'.repeat(step));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.botBubble }]}>
      <Animated.Text
        style={[
          styles.text,
          { color: colors.textSecondary, opacity: fadeAnim },
        ]}
      >
        {THINKING_PHRASES[phraseIndex]}
        <Text style={styles.dots}>{dots}</Text>
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    borderRadius: BORDER_RADIUS.bubble,
    marginLeft: SPACING.md,
    marginVertical: SPACING.xs,
    maxWidth: '70%',
  },
  text: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.italic,
  },
  dots: {
    letterSpacing: 1,
    fontFamily: FONTS.italic,
  },
});
