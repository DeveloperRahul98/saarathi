import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Bookmark, VerseBookmark, MessageBookmark } from '../types';

interface BookmarkState {
  bookmarks: Bookmark[];
}

interface BookmarkActions {
  addVerseBookmark: (verseId: number) => void;
  removeVerseBookmark: (verseId: number) => void;
  isVerseBookmarked: (verseId: number) => boolean;
  addMessageBookmark: (content: string, timestamp: number) => void;
  removeMessageBookmark: (id: string) => void;
  clearAllBookmarks: () => void;
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

export const useBookmarkStore = create<BookmarkState & BookmarkActions>()(
  persist(
    (set, get) => ({
      bookmarks: [],

      addVerseBookmark: (verseId: number) => {
        const state = get();
        const exists = state.bookmarks.some(
          (b) => b.type === 'verse' && b.verseId === verseId,
        );
        if (exists) return;

        const bookmark: VerseBookmark = {
          id: generateId(),
          type: 'verse',
          verseId,
          createdAt: Date.now(),
        };
        set({ bookmarks: [bookmark, ...state.bookmarks] });
      },

      removeVerseBookmark: (verseId: number) => {
        set((state) => ({
          bookmarks: state.bookmarks.filter(
            (b) => !(b.type === 'verse' && b.verseId === verseId),
          ),
        }));
      },

      isVerseBookmarked: (verseId: number) => {
        return get().bookmarks.some(
          (b) => b.type === 'verse' && b.verseId === verseId,
        );
      },

      addMessageBookmark: (content: string, timestamp: number) => {
        const state = get();
        const exists = state.bookmarks.some(
          (b) =>
            b.type === 'message' &&
            b.content === content &&
            b.timestamp === timestamp,
        );
        if (exists) return;

        const bookmark: MessageBookmark = {
          id: generateId(),
          type: 'message',
          content,
          timestamp,
          createdAt: Date.now(),
        };
        set({ bookmarks: [bookmark, ...state.bookmarks] });
      },

      removeMessageBookmark: (id: string) => {
        set((state) => ({
          bookmarks: state.bookmarks.filter((b) => b.id !== id),
        }));
      },

      clearAllBookmarks: () => set({ bookmarks: [] }),
    }),
    {
      name: 'saarathi-bookmark-store',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
