import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface JournalEntry {
  id: string;
  date: string;       // YYYY-MM-DD
  moods: string[];
  reflection: string;
  gratitude: string;
  createdAt: number;
}

interface JournalState {
  entries: JournalEntry[];
}

interface JournalActions {
  addEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  updateEntry: (id: string, updates: Partial<Pick<JournalEntry, 'moods' | 'reflection' | 'gratitude'>>) => void;
  deleteEntry: (id: string) => void;
  getEntryByDate: (date: string) => JournalEntry | undefined;
  clearAll: () => void;
}

export const useJournalStore = create<JournalState & JournalActions>()(
  persist(
    (set, get) => ({
      entries: [],

      addEntry: (entry) => {
        const newEntry: JournalEntry = {
          ...entry,
          id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          createdAt: Date.now(),
        };
        set((state) => ({ entries: [newEntry, ...state.entries] }));
      },

      updateEntry: (id, updates) => {
        set((state) => ({
          entries: state.entries.map((e) =>
            e.id === id ? { ...e, ...updates } : e,
          ),
        }));
      },

      deleteEntry: (id) => {
        set((state) => ({
          entries: state.entries.filter((e) => e.id !== id),
        }));
      },

      getEntryByDate: (date) => {
        return get().entries.find((e) => e.date === date);
      },

      clearAll: () => set({ entries: [] }),
    }),
    {
      name: 'saarathi-journal-store',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
