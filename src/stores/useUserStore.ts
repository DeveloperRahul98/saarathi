import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserState {
  name: string;
  currentMoods: string[];
  hasOnboarded: boolean;
}

interface UserActions {
  setName: (name: string) => void;
  setMoods: (moods: string[]) => void;
  setOnboarded: () => void;
  reset: () => void;
}

const initialState: UserState = {
  name: '',
  currentMoods: [],
  hasOnboarded: false,
};

export const useUserStore = create<UserState & UserActions>()(
  persist(
    (set) => ({
      ...initialState,

      setName: (name: string) => set({ name }),

      setMoods: (moods: string[]) => set({ currentMoods: moods }),

      setOnboarded: () => set({ hasOnboarded: true }),

      reset: () => set(initialState),
    }),
    {
      name: 'saarathi-user-store',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
