import { TimeOfDay } from '../types';

interface ReflectionPrompt {
  text: string;
  timeOfDay: TimeOfDay[];
}

const REFLECTION_PROMPTS: ReflectionPrompt[] = [
  // Morning (5am - 12pm)
  { text: 'How can I start my day with clarity?', timeOfDay: ['morning'] },
  { text: 'I want to feel motivated today', timeOfDay: ['morning'] },
  { text: 'Help me set an intention for today', timeOfDay: ['morning'] },
  { text: 'What does the Gita say about new beginnings?', timeOfDay: ['morning'] },

  // Afternoon (12pm - 5pm)
  { text: "I'm feeling overwhelmed at work", timeOfDay: ['afternoon'] },
  { text: 'How do I stay focused under stress?', timeOfDay: ['afternoon'] },
  { text: 'Help me find balance in a busy day', timeOfDay: ['afternoon'] },
  { text: "I'm struggling with a decision", timeOfDay: ['afternoon'] },

  // Evening (5pm - 9pm)
  { text: 'Help me reflect on my day', timeOfDay: ['evening'] },
  { text: 'I feel drained after today', timeOfDay: ['evening'] },
  { text: 'How can I let go of today\'s stress?', timeOfDay: ['evening'] },
  { text: 'What does the Gita teach about inner peace?', timeOfDay: ['evening'] },

  // Night (9pm - 5am)
  { text: "I can't stop my mind from racing", timeOfDay: ['night'] },
  { text: 'Help me find peace before sleep', timeOfDay: ['night'] },
  { text: 'I keep worrying about tomorrow', timeOfDay: ['night'] },
  { text: 'How do I calm a restless mind?', timeOfDay: ['night'] },
];

export function getTimeOfDay(): TimeOfDay {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'night';
}

export function getPromptsForNow(): string[] {
  const timeOfDay = getTimeOfDay();
  const matching = REFLECTION_PROMPTS.filter((p) =>
    p.timeOfDay.includes(timeOfDay),
  );
  const shuffled = [...matching].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 4).map((p) => p.text);
}
