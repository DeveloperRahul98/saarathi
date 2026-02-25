import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Language = 'en' | 'hi' | 'te';

interface LanguageState {
  language: Language;
}

interface LanguageActions {
  setLanguage: (lang: Language) => void;
}

export const useLanguageStore = create<LanguageState & LanguageActions>()(
  persist(
    (set) => ({
      language: 'en',

      setLanguage: (lang: Language) => set({ language: lang }),
    }),
    {
      name: 'saarathi-language-store',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
