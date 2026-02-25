import React, { useState, useRef, useMemo, useCallback } from 'react';
import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BORDER_RADIUS } from '../../src/constants/theme';
import { useThemeStore } from '../../src/stores/useThemeStore';
import { useJournalStore } from '../../src/stores/useJournalStore';
import { COLORS, SPACING, FONT_SIZE, FONTS } from '../../src/constants/theme';
import { MoodLabel } from '../../src/constants/moods';
import JournalEntryForm from '../../src/components/journal/JournalEntryForm';
import JournalEntryCard from '../../src/components/journal/JournalEntryCard';
import JournalDetailModal from '../../src/components/journal/JournalDetailModal';
import MoodTrend from '../../src/components/journal/MoodTrend';
import { JournalEntry } from '../../src/stores/useJournalStore';

function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

export default function JournalScreen() {
  const isDark = useThemeStore((s) => s.isDark);
  const colors = isDark ? COLORS.dark : COLORS.light;
  const insets = useSafeAreaInsets();

  const entries = useJournalStore((s) => s.entries);
  const addEntry = useJournalStore((s) => s.addEntry);
  const updateEntry = useJournalStore((s) => s.updateEntry);
  const deleteEntry = useJournalStore((s) => s.deleteEntry);
  const getEntryByDate = useJournalStore((s) => s.getEntryByDate);

  const today = getToday();
  const todayEntry = getEntryByDate(today);

  const [moods, setMoods] = useState<string[]>(todayEntry?.moods ?? []);
  const [reflection, setReflection] = useState(todayEntry?.reflection ?? '');
  const [gratitude, setGratitude] = useState(todayEntry?.gratitude ?? '');
  const [saveStatus, setSaveStatus] = useState<false | 'saved' | 'updated'>(false);
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const saveTimer = useRef<ReturnType<typeof setTimeout>>();

  // Past entries (exclude today)
  const pastEntries = useMemo(
    () => entries.filter((e) => e.date !== today),
    [entries, today],
  );

  const handleToggleMood = useCallback((mood: MoodLabel) => {
    setMoods((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood],
    );
  }, []);

  const handleSave = useCallback(() => {
    if (todayEntry) {
      updateEntry(todayEntry.id, { moods, reflection, gratitude });
      setSaveStatus('updated');
    } else {
      addEntry({ date: today, moods, reflection, gratitude });
      setSaveStatus('saved');
    }
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => setSaveStatus(false), 2000);
  }, [todayEntry, moods, reflection, gratitude, today, addEntry, updateEntry]);

  const handleDelete = useCallback(
    (id: string) => {
      Alert.alert(
        'Delete Entry',
        'Are you sure you want to delete this journal entry?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Delete', style: 'destructive', onPress: () => deleteEntry(id) },
        ],
      );
    },
    [deleteEntry],
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + SPACING.md },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[styles.header, { color: colors.text }]}>Journal</Text>

        <Text style={[styles.dateLabel, { color: colors.textSecondary }]}>
          Today — {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </Text>

        {saveStatus && (
          <View style={[styles.toast, { backgroundColor: colors.success + '20' }]}>
            <Ionicons name="checkmark-circle" size={18} color={colors.success} />
            <Text style={[styles.toastText, { color: colors.success }]}>
              {saveStatus === 'updated' ? 'Entry updated!' : 'Entry saved!'}
            </Text>
          </View>
        )}

        <JournalEntryForm
          moods={moods}
          reflection={reflection}
          gratitude={gratitude}
          onToggleMood={handleToggleMood}
          onReflectionChange={setReflection}
          onGratitudeChange={setGratitude}
          onSave={handleSave}
          isEditing={!!todayEntry}
        />

        <MoodTrend entries={entries} />

        {pastEntries.length > 0 && (
          <Text style={[styles.pastLabel, { color: colors.textSecondary }]}>
            Past Entries
          </Text>
        )}

        {pastEntries.map((entry) => (
          <JournalEntryCard key={entry.id} entry={entry} onPress={setSelectedEntry} onDelete={handleDelete} />
        ))}
      </ScrollView>

      <JournalDetailModal
        visible={selectedEntry !== null}
        entry={selectedEntry}
        onClose={() => setSelectedEntry(null)}
      />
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
    marginBottom: SPACING.xs,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    marginBottom: SPACING.sm,
  },
  toastText: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.semiBold,
  },
  dateLabel: {
    fontSize: FONT_SIZE.body,
    fontFamily: FONTS.medium,
    marginBottom: SPACING.md,
  },
  pastLabel: {
    fontSize: FONT_SIZE.caption,
    fontFamily: FONTS.semiBold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: SPACING.sm,
  },
});
