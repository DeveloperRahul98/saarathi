export const MOODS = [
  { label: 'Happy', emoji: '😊', themes: ['joy', 'gratitude'] },
  { label: 'Stressed', emoji: '😰', themes: ['stress', 'peace'] },
  { label: 'Anxious', emoji: '😟', themes: ['anxiety', 'fear'] },
  { label: 'Lost', emoji: '😶', themes: ['confusion', 'duty/purpose'] },
  { label: 'Sad', emoji: '😢', themes: ['grief/loss', 'peace'] },
  { label: 'Angry', emoji: '😤', themes: ['anger', 'forgiveness'] },
  { label: 'Confused', emoji: '🤔', themes: ['confusion', 'self-doubt'] },
] as const;

export type MoodLabel = (typeof MOODS)[number]['label'];
