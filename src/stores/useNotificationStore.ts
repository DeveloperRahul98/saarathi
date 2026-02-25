import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface NotificationState {
  enabled: boolean;
  morningVerseTime: string;       // "HH:MM" format
  eveningReflectionTime: string;  // "HH:MM" format
  streakReminder: boolean;
}

interface NotificationActions {
  setEnabled: (enabled: boolean) => void;
  setMorningTime: (time: string) => void;
  setEveningTime: (time: string) => void;
  setStreakReminder: (enabled: boolean) => void;
}

export const useNotificationStore = create<NotificationState & NotificationActions>()(
  persist(
    (set) => ({
      enabled: false,
      morningVerseTime: '08:00',
      eveningReflectionTime: '20:00',
      streakReminder: true,

      setEnabled: (enabled) => set({ enabled }),
      setMorningTime: (time) => set({ morningVerseTime: time }),
      setEveningTime: (time) => set({ eveningReflectionTime: time }),
      setStreakReminder: (enabled) => set({ streakReminder: enabled }),
    }),
    {
      name: 'saarathi-notification-store',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
