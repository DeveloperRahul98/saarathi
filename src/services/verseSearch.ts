import verseThemes from '../data/verseThemes.json';
import { VerseThemeEntry } from '../types';

const verseThemeData = verseThemes as VerseThemeEntry[];

/**
 * Find relevant Gita verses based on keyword matching against
 * the user's message. Scores each verse theme entry and returns
 * the top N results.
 */
export function findRelevantVerses(
  userMessage: string,
  topN: number = 3,
): VerseThemeEntry[] {
  const lowerMessage = userMessage.toLowerCase();
  const userWords = lowerMessage.split(/\s+/).filter((w) => w.length > 2);

  const scored = verseThemeData
    .map((entry) => {
      let score = 0;

      // +3 for each keyword that appears in the message
      for (const keyword of entry.keywords) {
        if (lowerMessage.includes(keyword.toLowerCase())) {
          score += 3;
        }
      }

      // +2 for each theme word that partially matches a user word
      for (const theme of entry.themes) {
        const lowerTheme = theme.toLowerCase();
        for (const userWord of userWords) {
          if (
            lowerTheme.includes(userWord) ||
            userWord.includes(lowerTheme)
          ) {
            score += 2;
            break; // Only count each theme once
          }
        }
      }

      return { entry, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topN)
    .map((item) => item.entry);

  return scored;
}
