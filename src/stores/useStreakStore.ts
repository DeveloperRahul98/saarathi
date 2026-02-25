import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface StreakState {
  lastActiveDate: string | null;
  currentStreak: number;
  longestStreak: number;
}

interface StreakActions {
  recordActivity: () => void;
}

export const useStreakStore = create<StreakState & StreakActions>()(
  persist(
    (set, get) => ({
      lastActiveDate: null,
      currentStreak: 0,
      longestStreak: 0,

      recordActivity: () => {
        const today = new Date().toISOString().split('T')[0];
        const state = get();

        if (state.lastActiveDate === today) return;

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        let newStreak: number;
        if (state.lastActiveDate === yesterdayStr) {
          newStreak = state.currentStreak + 1;
        } else {
          newStreak = 1;
        }

        set({
          lastActiveDate: today,
          currentStreak: newStreak,
          longestStreak: Math.max(newStreak, state.longestStreak),
        });
      },
    }),
    {
      name: 'saarathi-streak-store',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
