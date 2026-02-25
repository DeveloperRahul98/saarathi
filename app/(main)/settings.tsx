import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  Alert,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUserStore } from '../../src/stores/useUserStore';
import { useChatStore } from '../../src/stores/useChatStore';
import { useThemeStore } from '../../src/stores/useThemeStore';
import { useJournalStore } from '../../src/stores/useJournalStore';
import { COLORS, SPACING, BORDER_RADIUS, FONT_SIZE, FONTS } from '../../src/constants/theme';

// TODO: Re-enable notifications when using a development build
// import { useNotificationStore } from '../../src/stores/useNotificationStore';
// import {
//   requestPermissions,
//   scheduleDailyNotifications,
//   cancelAllNotifications,
// } from '../../src/services/notifications';

export default function SettingsScreen() {
  const { name, setName, reset: resetOnboarding } = useUserStore();
  const clearAllHistory = useChatStore((s) => s.clearAllHistory);
  const clearJournal = useJournalStore((s) => s.clearAll);
  const { isDark, toggleTheme } = useThemeStore();
  const colors = isDark ? COLORS.dark : COLORS.light;
  const insets = useSafeAreaInsets();
  const [editName, setEditName] = useState(name);
  const [isEditing, setIsEditing] = useState(false);

  const handleSaveName = () => {
    if (editName.trim()) {
      setName(editName.trim());
      setIsEditing(false);
    }
  };

  const handleResetOnboarding = () => {
    Alert.alert(
      'Reset Onboarding',
      'This will take you back to the welcome screen. Your conversations will be kept.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetOnboarding();
            router.replace('/');
          },
        },
      ]
    );
  };

  const handleClearHistory = () => {
    Alert.alert(
      'Clear All History',
      'This will permanently delete all your conversations. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: clearAllHistory,
        },
      ]
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + SPACING.md }]}
    >
      <Text style={[styles.header, { color: colors.text }]}>Settings</Text>

      {/* Profile Section */}
      <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Profile</Text>
        <View style={styles.row}>
          <Ionicons name="person-outline" size={20} color={colors.textSecondary} />
          {isEditing ? (
            <View style={styles.editRow}>
              <TextInput
                style={[styles.editInput, { color: colors.text, borderColor: colors.border }]}
                value={editName}
                onChangeText={setEditName}
                maxLength={30}
                autoFocus
              />
              <TouchableOpacity onPress={handleSaveName}>
                <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.editRow} onPress={() => setIsEditing(true)}>
              <Text style={[styles.rowText, { color: colors.text }]}>{name}</Text>
              <Ionicons name="pencil-outline" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Appearance Section */}
      <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Appearance</Text>
        <View style={styles.row}>
          <Ionicons
            name={isDark ? 'moon' : 'sunny-outline'}
            size={20}
            color={colors.textSecondary}
          />
          <Text style={[styles.rowText, { color: colors.text, flex: 1 }]}>Dark Mode</Text>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      {/* TODO: Re-enable Notifications Section when using a development build */}

      {/* Data Section */}
      <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Data</Text>
        <TouchableOpacity style={styles.row} onPress={handleResetOnboarding} activeOpacity={0.7}>
          <Ionicons name="refresh-outline" size={20} color={colors.textSecondary} />
          <Text style={[styles.rowText, { color: colors.text }]}>Reset Onboarding</Text>
        </TouchableOpacity>
        <View style={[styles.divider, { backgroundColor: colors.divider }]} />
        <TouchableOpacity style={styles.row} onPress={handleClearHistory} activeOpacity={0.7}>
          <Ionicons name="trash-outline" size={20} color={colors.error} />
          <Text style={[styles.rowText, { color: colors.error }]}>Clear All Conversations</Text>
        </TouchableOpacity>
        <View style={[styles.divider, { backgroundColor: colors.divider }]} />
        <TouchableOpacity
          style={styles.row}
          onPress={() => {
            Alert.alert(
              'Clear Journal',
              'This will permanently delete all your journal entries. This action cannot be undone.',
              [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Clear All', style: 'destructive', onPress: clearJournal },
              ],
            );
          }}
          activeOpacity={0.7}
        >
          <Ionicons name="journal-outline" size={20} color={colors.error} />
          <Text style={[styles.rowText, { color: colors.error }]}>Clear Journal Entries</Text>
        </TouchableOpacity>
      </View>

      {/* About Section */}
      <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>About</Text>
        <View style={styles.aboutContent}>
          <Text style={[styles.aboutTitle, { color: colors.text }]}>Saarathi</Text>
          <Text style={[styles.aboutMeaning, { color: colors.primary }]}>
            (Charioteer)
          </Text>
          <Text style={[styles.aboutDesc, { color: colors.textSecondary }]}>
            Just as Krishna guided Arjuna as his charioteer through the battle of Kurukshetra, Saarathi guides you through life's challenges with wisdom from the Bhagavad Gita.
          </Text>
          <Text style={[styles.version, { color: colors.textMuted }]}>Version 1.0.0</Text>
          <Text style={[styles.signature, { color: colors.textMuted }]}>RKE</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  header: {
    fontSize: FONT_SIZE.title,
    fontFamily: FONTS.bold,
    marginBottom: SPACING.lg,
  },
  section: {
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.semiBold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: SPACING.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  rowText: {
    fontSize: FONT_SIZE.bodyLarge,
    fontFamily: FONTS.regular,
  },
  editRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  editInput: {
    flex: 1,
    fontSize: FONT_SIZE.bodyLarge,
    borderBottomWidth: 1,
    paddingVertical: 4,
    fontFamily: FONTS.regular,
  },
  divider: {
    height: 1,
    marginVertical: SPACING.xs,
  },
  aboutContent: {
    alignItems: 'center',
    paddingVertical: SPACING.sm,
  },
  aboutTitle: {
    fontSize: FONT_SIZE.title,
    fontFamily: FONTS.bold,
  },
  aboutMeaning: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.italic,
    marginBottom: SPACING.sm,
  },
  aboutDesc: {
    fontSize: FONT_SIZE.body,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: SPACING.md,
    fontFamily: FONTS.regular,
  },
  version: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.regular,
  },
  signature: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.italic,
    marginTop: SPACING.sm,
    letterSpacing: 2,
  },
});
