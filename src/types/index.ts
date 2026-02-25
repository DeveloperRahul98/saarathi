export interface Message {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: number;
  verseRefs?: VerseReference[];
  isStreaming?: boolean;
}

export interface VerseReference {
  chapter: number;
  verse: number;
  sanskrit: string;
  transliteration: string;
  translation: string;
  wordMeanings?: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}

export interface UserProfile {
  name: string;
  currentMood?: string;
  hasOnboarded: boolean;
  createdAt: number;
}

export interface GitaVerse {
  id: number;
  chapter_number: number;
  verse_number: number;
  text: string;
  transliteration: string;
  word_meanings: string;
}

export interface GitaTranslation {
  verse_id: number;
  authorName: string;
  description: string;
  lang: string;
}

export interface VerseThemeEntry {
  verse_id: number;
  chapter: number;
  verse: number;
  themes: string[];
  keywords: string[];
  summary: string;
  translation: string;
  translation_hi: string;
  translation_te: string;
}

// === Bookmark Types ===
export interface VerseBookmark {
  id: string;
  type: 'verse';
  verseId: number;
  createdAt: number;
}

export interface MessageBookmark {
  id: string;
  type: 'message';
  content: string;
  timestamp: number;
  createdAt: number;
}

export type Bookmark = VerseBookmark | MessageBookmark;

// === Reflection Prompt Types ===
export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';
