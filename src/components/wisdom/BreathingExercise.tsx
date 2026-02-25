import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Animated,
  StyleSheet,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { COLORS, SPACING, FONT_SIZE, BORDER_RADIUS, FONTS } from '../../constants/theme';
import { useThemeStore } from '../../stores/useThemeStore';

interface BreathingExerciseProps {
  visible: boolean;
  onClose: () => void;
}

type Phase = 'inhale' | 'hold' | 'exhale';

const PHASE_CONFIG: Record<Phase, { label: string; duration: number }> = {
  inhale: { label: 'Inhale', duration: 4000 },
  hold: { label: 'Hold', duration: 7000 },
  exhale: { label: 'Exhale', duration: 8000 },
};

const PHASE_ORDER: Phase[] = ['inhale', 'hold', 'exhale'];

export default function BreathingExercise({ visible, onClose }: BreathingExerciseProps) {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;
  const insets = useSafeAreaInsets();

  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState<Phase>('inhale');
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const scaleAnim = useRef(new Animated.Value(0.6)).current;
  const phaseTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sessionInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  const triggerHaptic = useCallback(() => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  }, []);

  const animatePhase = useCallback(
    (currentPhase: Phase) => {
      setPhase(currentPhase);
      triggerHaptic();

      const { duration } = PHASE_CONFIG[currentPhase];

      if (currentPhase === 'inhale') {
        Animated.timing(scaleAnim, {
          toValue: 1.0,
          duration,
          useNativeDriver: true,
        }).start();
      } else if (currentPhase === 'exhale') {
        Animated.timing(scaleAnim, {
          toValue: 0.6,
          duration,
          useNativeDriver: true,
        }).start();
      }
      // hold: no animation, scale stays at 1.0

      const currentIndex = PHASE_ORDER.indexOf(currentPhase);
      const nextPhase = PHASE_ORDER[(currentIndex + 1) % PHASE_ORDER.length];

      phaseTimeout.current = setTimeout(() => {
        animatePhase(nextPhase);
      }, duration);
    },
    [scaleAnim, triggerHaptic],
  );

  const startBreathing = useCallback(() => {
    setIsRunning(true);
    scaleAnim.setValue(0.6);
    animatePhase('inhale');

    sessionInterval.current = setInterval(() => {
      setSessionSeconds((s) => s + 1);
    }, 1000);
  }, [animatePhase, scaleAnim]);

  const stopBreathing = useCallback(() => {
    setIsRunning(false);
    if (phaseTimeout.current) clearTimeout(phaseTimeout.current);
    if (sessionInterval.current) clearInterval(sessionInterval.current);
    scaleAnim.stopAnimation();
  }, [scaleAnim]);

  const handleToggle = () => {
    if (isRunning) {
      stopBreathing();
    } else {
      startBreathing();
    }
  };

  const handleClose = () => {
    stopBreathing();
    setSessionSeconds(0);
    setPhase('inhale');
    scaleAnim.setValue(0.6);
    onClose();
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (phaseTimeout.current) clearTimeout(phaseTimeout.current);
      if (sessionInterval.current) clearInterval(sessionInterval.current);
    };
  }, []);

  // Reset when modal opens
  useEffect(() => {
    if (visible) {
      setSessionSeconds(0);
      setPhase('inhale');
      setIsRunning(false);
      scaleAnim.setValue(0.6);
    }
  }, [visible, scaleAnim]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="fullScreen">
      <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
        {/* Close button */}
        <TouchableOpacity
          onPress={handleClose}
          style={[styles.closeBtn, { backgroundColor: colors.surface }]}
          activeOpacity={0.7}
        >
          <Ionicons name="close" size={24} color={colors.text} />
        </TouchableOpacity>

        {/* Title */}
        <View style={styles.header}>
          <Ionicons name="leaf-outline" size={28} color={colors.primary} />
          <Text style={[styles.title, { color: colors.text }]}>4-7-8 Breathing</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Find your calm
          </Text>
        </View>

        {/* Breathing Circle */}
        <View style={styles.circleArea}>
          <Animated.View
            style={[
              styles.circle,
              {
                backgroundColor: colors.primary + '20',
                borderColor: colors.primary,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <Text style={[styles.phaseLabel, { color: colors.primary }]}>
              {PHASE_CONFIG[phase].label}
            </Text>
            <Text style={[styles.phaseDuration, { color: colors.textSecondary }]}>
              {PHASE_CONFIG[phase].duration / 1000}s
            </Text>
          </Animated.View>
        </View>

        {/* Session timer */}
        <Text style={[styles.timer, { color: colors.textMuted }]}>
          Session: {formatTime(sessionSeconds)}
        </Text>

        {/* Start/Pause button */}
        <TouchableOpacity
          onPress={handleToggle}
          activeOpacity={0.8}
          style={[styles.actionBtn, { backgroundColor: colors.primary }]}
        >
          <Ionicons
            name={isRunning ? 'pause' : 'play'}
            size={24}
            color={colors.textOnPrimary}
          />
          <Text style={[styles.actionText, { color: colors.textOnPrimary }]}>
            {isRunning ? 'Pause' : 'Start'}
          </Text>
        </TouchableOpacity>

        {/* Instructions */}
        <Text style={[styles.instructions, { color: colors.textMuted }]}>
          Inhale 4s {'\u2022'} Hold 7s {'\u2022'} Exhale 8s
        </Text>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  closeBtn: {
    position: 'absolute',
    top: 56,
    right: SPACING.md,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  header: {
    alignItems: 'center',
    marginTop: 80,
  },
  title: {
    fontSize: FONT_SIZE.title,
    fontFamily: FONTS.bold,
    marginTop: SPACING.sm,
  },
  subtitle: {
    fontSize: FONT_SIZE.bodyLarge,
    marginTop: SPACING.xs,
    fontFamily: FONTS.regular,
  },
  circleArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  phaseLabel: {
    fontSize: FONT_SIZE.title,
    fontFamily: FONTS.semiBold,
  },
  phaseDuration: {
    fontSize: FONT_SIZE.body,
    marginTop: SPACING.xs,
    fontFamily: FONTS.regular,
  },
  timer: {
    fontSize: FONT_SIZE.bodyLarge,
    marginBottom: SPACING.lg,
    fontFamily: FONTS.regular,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  actionText: {
    fontSize: FONT_SIZE.bodyLarge,
    fontFamily: FONTS.semiBold,
  },
  instructions: {
    fontSize: FONT_SIZE.body,
    marginBottom: 60,
    fontFamily: FONTS.regular,
  },
});
