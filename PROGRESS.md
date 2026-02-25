# Saarathi — Development Progress

A running log of features built, in the order they were implemented.

---

## Phase 1: Core Chat App

### Chat with Gemini AI
- Built chat screen with message bubbles (user + bot)
- Integrated Google Gemini 2.5 Flash API for AI responses
- System prompt grounded in Bhagavad Gita philosophy
- Bot responses reference relevant Gita verses with chapter/verse citations
- Inline verse cards rendered inside chat messages
- Chat history persistence with Zustand + AsyncStorage
- Conversation list with load/delete functionality

### Onboarding
- Welcome screen with name input and mood selector
- Moods: Happy, Stressed, Anxious, Lost, Sad, Angry, Confused
- Mood data used to personalise system prompt and verse context

### Theme System
- Light and dark mode support
- Full color palette for both themes (COLORS.light / COLORS.dark)
- Theme toggle in Settings screen
- Consistent design tokens: SPACING, FONT_SIZE, BORDER_RADIUS

### Navigation
- Expo Router file-based routing
- Tab navigator: Chat, History, Wisdom, Settings
- Ionicons for tab bar icons

---

## Phase 2: Creative Loading + UX Fix

### Thinking Indicator
- Replaced static bouncing dots with rotating wisdom phrases
- Phrases like "Reflecting on your words...", "Gathering wisdom...", "Finding the right verse..."
- Smooth fade-in/fade-out animation every 3 seconds
- Animated trailing dots (. → .. → ...) for liveliness

### Welcome Text Centering Fix
- Fixed empty chat screen: welcome text now properly centered
- Changed `flex: 1` to `flexGrow: 1` in FlatList contentContainerStyle
- Disabled scroll when message list is empty

---

## Phase 3: Language Mirroring

### Hinglish / Tenglish Support
- Added language mirroring instructions to system prompt
- When user chats in Hinglish (Hindi + English), Saarathi responds in Hinglish
- Same for Tenglish (Telugu + English)
- Pure Hindi or Telugu also supported

---

## Phase 4: Wisdom Tab + Engagement Features

### Wisdom Tab (New Bottom Tab)
- Added 4th tab "Wisdom" with book-outline icon
- Tab sits between History and Settings

### Daily Verse
- Shows a new Bhagavad Gita verse every day (deterministic: dayOfYear % total verses)
- Displays translation, summary, and theme tags
- Bookmark toggle to save favourite verses

### Gita Explorer
- Browse all 71 curated verses
- Horizontal scrolling theme filter chips (Duty, Peace, Anger, Fear, etc.)
- Verses grouped by chapter
- Each verse card shows translation, summary, themes
- Bookmark toggle on each card

### Breathing Exercise
- 4-7-8 breathing technique (4s inhale, 7s hold, 8s exhale)
- Full-screen modal with animated breathing circle
- Scaling animation: circle grows on inhale, shrinks on exhale
- Phase labels: "Breathe In", "Hold", "Breathe Out"
- Start/pause controls, session timer
- Haptic feedback on phase transitions
- Entry via BreathingCard on Wisdom tab

### Bookmarks System
- Zustand store for verse bookmarks and message bookmarks
- Verse bookmarks: save by verse_id from any verse card
- Message bookmarks: long-press bot messages to save
- BookmarksSection on Wisdom tab shows all saved items
- Remove bookmarks with tap

### Streak System
- Tracks consecutive days of chat activity
- Streak badge shown on empty chat screen ("X day streak")
- Persists across sessions via AsyncStorage

### Reflection Prompts
- 16 prompts split by time of day (morning/afternoon/evening/night)
- Shown as tappable chips on empty chat screen
- Tapping a chip sends it as a user message
- 4 random prompts shown at a time

### Verse Data
- 71 hand-curated Bhagavad Gita verses in verseThemes.json
- Each verse: chapter, verse number, verse_id, translation, summary, themes array
- Themes used for filtering, mood matching, and chat context

---

## Phase 5: Premium Font

### Poppins Font
- Installed `expo-font` + `@expo-google-fonts/poppins`
- Loaded 5 variants: Regular (400), Medium (500), SemiBold (600), Bold (700), Italic (400)
- Added FONTS constant to theme.ts
- Applied Poppins across all 18+ components
- Replaced all `fontWeight` with `fontFamily` (React Native requirement for custom fonts)

---

## Phase 6: Multi-Language + Verse Detail

### Multi-Language Translations
- Added `translation_hi` (Hindi/Devanagari) and `translation_te` (Telugu) to all 71 verses
- Created `useLanguageStore` with Zustand + AsyncStorage persistence
- Language toggle (English / Hindi / Telugu) on Wisdom tab
- All verse displays (Daily Verse, Explorer, Bookmarks) are language-aware
- Language preference persists across app restarts

### Verse Detail Modal
- Full-screen modal for reading a verse in detail
- Large readable text optimised for older users
- Shows: chapter/verse reference, language toggle, full translation, summary, theme chips
- Accessible by tapping any verse card (Daily Verse or Explorer)
- Has its own inline language toggle

### Verse Cards Made Tappable
- DailyVerseCard accepts `onPress` prop, wrapped in TouchableOpacity
- GitaExplorer passes `onVersePress` to each ExplorerVerseCard
- Tapping any verse opens the VerseDetailModal

---

## Phase 7: Mood Welcome + Onboarding Polish

### Happy Mood
- Added "Happy" option to mood selector (first in the list)
- Emoji: smiling face, themes: joy, gratitude

### Mood-Based Welcome Message
- When a new chat starts, if the user has moods selected, Saarathi greets them with a personalized calming message
- Each mood has a unique compassionate response rooted in Gita philosophy
- Handles combinations: happy-only, mixed happy + negative, negative-only
- Message injected automatically as first bot message in every new conversation

### Feature Highlights on Welcome Screen
- Added "What Saarathi offers" section to the onboarding page
- 4 feature cards with icons: Wise Conversations, Gita Explorer, Breathing Exercises, Bookmarks & Streaks
- Displayed between mood selector and "Begin Your Journey" button

### Documentation
- Created README.md with full feature list, tech stack, project structure, setup instructions
- Created PROGRESS.md (this file) with detailed development timeline

---

## Files Summary

| Category | Count |
|----------|-------|
| App screens | 7 |
| Components | 16 |
| Stores | 6 |
| Services | 3 |
| Hooks | 1 |
| Constants | 4 |
| Utils | 2 |
| Data files | 1 (71 verses) |
| **Total source files** | **~40** |
