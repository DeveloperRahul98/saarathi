# Saarathi

**Your guide through life's battles** — a Bhagavad Gita-inspired AI companion app built with React Native and Expo.

Saarathi is a mobile app that combines the timeless wisdom of the Bhagavad Gita with modern AI to help users navigate stress, anxiety, confusion, and everyday challenges. It offers thoughtful conversations, curated shlokas, breathing exercises, and more.

## Features

### AI Chat with Gita Wisdom
- Conversations powered by Google Gemini 2.5 Flash
- Responses grounded in Bhagavad Gita verses with inline shloka references
- Mood-aware welcome messages based on how you're feeling
- Creative "thinking" indicator with rotating wisdom phrases while the AI responds
- Language mirroring — chat in Hinglish or Tenglish and Saarathi replies the same way

### Wisdom Tab
- **Daily Verse** — a new shloka every day with translation and summary
- **Gita Explorer** — browse all 71 curated verses, filter by theme (Duty, Peace, Anger, Fear, etc.)
- **Multi-language support** — read translations in English, Hindi, and Telugu
- **Verse Detail View** — full-screen modal with large, readable text for detailed shloka reading
- **Bookmarks** — save your favourite verses and chat messages
- **Breathing Exercise** — guided 4-7-8 breathing technique with animated visuals and haptic feedback

### Engagement
- **Reflection Chips** — time-of-day-based conversation starters on the empty chat screen
- **Daily Streak** — tracks consecutive days of chatting
- **Bookmarks** — long-press any bot message to save it; tap bookmark icon on any verse

### Personalisation
- Mood selection during onboarding (Happy, Stressed, Anxious, Lost, Sad, Angry, Confused)
- Light and dark theme support
- Poppins font throughout for a premium feel
- Language preference persists across sessions

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native 0.81 + Expo SDK 54 |
| Routing | Expo Router v6 (file-based) |
| State | Zustand with AsyncStorage persistence |
| AI | Google Gemini 2.5 Flash (`@google/genai`) |
| Font | Poppins (Regular, Medium, SemiBold, Bold, Italic) |
| Icons | `@expo/vector-icons` (Ionicons) |
| Animations | React Native Animated API |
| Haptics | `expo-haptics` |

## Project Structure

```
Saarathi/
  app/                          # Expo Router screens
    _layout.tsx                 # Root layout (font loading)
    index.tsx                   # Onboarding / welcome screen
    (main)/
      _layout.tsx               # Tab navigator (Chat, History, Wisdom, Settings)
      chat.tsx                  # Chat screen
      history.tsx               # Conversation history
      wisdom.tsx                # Wisdom tab
      settings.tsx              # Settings (theme, reset)
  src/
    components/
      chat/                     # Chat UI components
        ChatBackground.tsx      # Decorative background pattern
        ChatHeader.tsx          # Header with new-chat button
        ChatInput.tsx           # Message input bar
        MessageBubble.tsx       # Message bubble with bookmark support
        MessageList.tsx         # FlatList with empty state
        ReflectionChips.tsx     # Tappable suggestion chips
        TypingIndicator.tsx     # Rotating thinking phrases
        VerseCard.tsx           # Inline verse reference card
      wisdom/                   # Wisdom tab components
        BookmarksSection.tsx    # Saved verses and messages
        BreathingCard.tsx       # Entry card for breathing exercise
        BreathingExercise.tsx   # Full-screen 4-7-8 breathing modal
        DailyVerseCard.tsx      # Daily verse with bookmark
        GitaExplorer.tsx        # Browse all verses with theme filters
        VerseDetailModal.tsx    # Full-screen verse detail view
      onboarding/
        MoodSelector.tsx        # Mood chip selector
      common/
        BackgroundPattern.tsx   # SVG-like decorative background
    constants/
      moods.ts                  # Mood definitions with emoji and themes
      reflectionPrompts.ts      # Time-based reflection prompts
      systemPrompt.ts           # Gemini system prompt
      theme.ts                  # Colors, spacing, fonts, typography
    data/
      verseThemes.json          # 71 curated Gita verses (EN/HI/TE)
    hooks/
      useChat.ts                # Chat logic hook (Gemini + stores)
    services/
      gemini.ts                 # Gemini API client
      promptBuilder.ts          # System prompt builder with verse context
      verseSearch.ts            # Semantic verse search for chat context
    stores/
      useBookmarkStore.ts       # Verse and message bookmarks
      useChatStore.ts           # Chat messages and conversations
      useLanguageStore.ts       # Language preference (en/hi/te)
      useStreakStore.ts         # Daily activity streak
      useThemeStore.ts          # Light/dark theme
      useUserStore.ts           # User name, moods, onboarding
    types/
      index.ts                  # TypeScript type definitions
    utils/
      moodWelcome.ts            # Mood-based welcome message generator
      parseVerseRef.ts          # Parse verse references from bot text
```

## Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your phone (or an emulator)

### Setup
```bash
# Clone the repo
git clone <repo-url>
cd Saarathi

# Install dependencies
npm install

# Start the dev server
npx expo start
```

### Environment
The app uses Google Gemini API. Make sure your API key is configured in `src/services/gemini.ts`.

## Screens

1. **Onboarding** — Enter your name, select moods, see feature highlights
2. **Chat** — AI conversation with Gita wisdom, mood-aware welcome message
3. **History** — Browse and reload past conversations
4. **Wisdom** — Daily verse, Gita explorer, breathing exercise, bookmarks
5. **Settings** — Theme toggle, language, reset data
