import verseThemes from '../data/verseThemes.json';
import { VerseReference, VerseThemeEntry } from '../types';

const verseThemeData = verseThemes as VerseThemeEntry[];

/**
 * Parse verse references like [Gita 2.47] from bot response text.
 * Looks up each chapter.verse in the verseThemes data to get
 * the full translation and metadata.
 */
export function parseVerseReferences(text: string): VerseReference[] {
  const regex = /\[Gita\s+(\d+)\.(\d+)\]/gi;
  const references: VerseReference[] = [];
  const seen = new Set<string>();

  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const chapter = parseInt(match[1], 10);
    const verse = parseInt(match[2], 10);
    const key = `${chapter}.${verse}`;

    // Avoid duplicate references in the same message
    if (seen.has(key)) continue;
    seen.add(key);

    const entry = verseThemeData.find(
      (v) => v.chapter === chapter && v.verse === verse,
    );

    references.push({
      chapter,
      verse,
      sanskrit: entry ? '' : '',
      transliteration: entry ? '' : '',
      translation: entry?.translation ?? '',
      wordMeanings: undefined,
    });
  }

  return references;
}
