/**
 * Generates a personalized calming welcome message
 * based on the moods the user selected during onboarding.
 */

const MOOD_RESPONSES: Record<string, string> = {
  Happy:
    "It's wonderful to feel that joy inside you! Let's nurture that positivity and share it with the world.",
  Stressed:
    'Stress can weigh heavy on the mind, but remember — even the strongest warriors in the Gita found peace through stillness.',
  Anxious:
    "Anxiety often comes from worrying about what's ahead. Take a deep breath — this moment, right now, is all that truly matters.",
  Lost:
    "Feeling lost is not a weakness — it's the beginning of a deeper search for purpose. Arjuna felt the same before Krishna showed him the way.",
  Sad:
    'Sadness is the heart asking for care. Be gentle with yourself — every storm passes, and the sun always returns.',
  Angry:
    'Anger is a powerful energy. The Gita teaches us to channel it wisely — not to suppress it, but to understand what it\'s trying to tell us.',
  Confused:
    "When the mind feels clouded, clarity comes from pausing, not rushing. Let's untangle things together, one thought at a time.",
};

function getMoodLine(mood: string): string {
  return MOOD_RESPONSES[mood] || '';
}

export function generateMoodWelcome(name: string, moods: string[]): string {
  if (moods.length === 0) return '';

  const hasHappy = moods.includes('Happy');
  const negativeMoods = moods.filter((m) => m !== 'Happy');
  const hasNegative = negativeMoods.length > 0;

  let message = `Namaste, ${name}! 🙏\n\n`;

  if (hasHappy && !hasNegative) {
    // Only happy
    message += getMoodLine('Happy');
    message +=
      '\n\nI\'m here whenever you want to talk, reflect, or explore the wisdom of the Gita. Let\'s keep that good energy flowing!';
  } else if (hasHappy && hasNegative) {
    // Mix of happy and other feelings
    message += getMoodLine('Happy');
    message += '\n\n';
    message +=
      "But I also sense there's more going on beneath the surface.\n\n";
    negativeMoods.forEach((mood) => {
      const line = getMoodLine(mood);
      if (line) message += `${line}\n\n`;
    });
    message +=
      "It's okay to feel many things at once — that's what makes you human. I'm right here with you.";
  } else {
    // Only negative/other feelings
    message += "I can feel that you're carrying a lot right now.\n\n";
    negativeMoods.forEach((mood) => {
      const line = getMoodLine(mood);
      if (line) message += `${line}\n\n`;
    });
    message +=
      "Remember what Krishna told Arjuna — \"You have the right to perform your duty, but never to the fruits of your actions.\" One step at a time. I'm here to walk with you.";
  }

  return message.trim();
}
