/**
 * Mindful Gamification & Achievement Badges Engine
 * CalmSpace Therapy App
 */

export const BADGE_TIERS = {
  BRONZE: { label: 'Bronze', color: '#b45309', border: '#f59e0b', bg: '#fef3c7' },
  SILVER: { label: 'Silver', color: '#475569', border: '#94a3b8', bg: '#f1f5f9' },
  GOLD: { label: 'Gold', color: '#b45309', border: '#fbbf24', bg: '#fffbeb' },
  PLATINUM: { label: 'Platinum', color: '#6d28d9', border: '#a855f7', bg: '#faf5ff' },
};

export const LEVELS = [
  { level: 1, title: 'Mindful Novice', minXp: 0, maxXp: 200, emoji: '🌱' },
  { level: 2, title: 'Serene Seeker', minXp: 200, maxXp: 500, emoji: '🌿' },
  { level: 3, title: 'Zen Practitioner', minXp: 500, maxXp: 1000, emoji: '🧘' },
  { level: 4, title: 'Inner Peace Guide', minXp: 1000, maxXp: 1800, emoji: '✨' },
  { level: 5, title: 'Mindfulness Master', minXp: 1800, maxXp: 3000, emoji: '👑' },
];

export function getLevelForXp(xp = 0) {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (xp >= LEVELS[i].minXp) {
      const cur = LEVELS[i];
      const next = LEVELS[i + 1] || null;
      const progressPercent = next
        ? Math.min(100, Math.round(((xp - cur.minXp) / (next.minXp - cur.minXp)) * 100))
        : 100;
      return {
        ...cur,
        progressPercent,
        nextLevel: next,
        xpToNext: next ? next.minXp - xp : 0,
      };
    }
  }
  return { ...LEVELS[0], progressPercent: 0, nextLevel: LEVELS[1], xpToNext: 200 };
}

export const BADGES = [
  {
    id: 'first_breath',
    title: 'First Breath',
    emoji: '🫁',
    category: 'Practices',
    tier: 'BRONZE',
    description: 'Complete your first mindful breathing exercise session.',
    xp: 100,
    check: (stats) => (stats.breathingCount || 0) >= 1,
    progress: (stats) => ({ current: Math.min(stats.breathingCount || 0, 1), max: 1 }),
  },
  {
    id: 'gratitude_seed',
    title: 'Gratitude Seed',
    emoji: '🌱',
    category: 'Practices',
    tier: 'BRONZE',
    description: 'Write your first therapeutic journal reflection.',
    xp: 100,
    check: (stats) => (stats.journalCount || 0) >= 1,
    progress: (stats) => ({ current: Math.min(stats.journalCount || 0, 1), max: 1 }),
  },
  {
    id: 'self_aware',
    title: 'Self Aware',
    emoji: '📊',
    category: 'Practices',
    tier: 'BRONZE',
    description: 'Log your emotional state on the Mood Tracker.',
    xp: 75,
    check: (stats) => (stats.moodCount || 0) >= 1,
    progress: (stats) => ({ current: Math.min(stats.moodCount || 0, 1), max: 1 }),
  },
  {
    id: 'open_heart',
    title: 'Open Heart',
    emoji: '💬',
    category: 'Practices',
    tier: 'BRONZE',
    description: 'Share your thoughts with CalmBot therapeutic companion.',
    xp: 50,
    check: (stats) => (stats.chatCount || 0) >= 1,
    progress: (stats) => ({ current: Math.min(stats.chatCount || 0, 1), max: 1 }),
  },
  {
    id: 'sound_explorer',
    title: 'Sonic Sanctuary',
    emoji: '🎧',
    category: 'Exploration',
    tier: 'BRONZE',
    description: 'Play ambient nature soundscapes to relax your senses.',
    xp: 50,
    check: (stats) => (stats.soundsPlayedCount || 0) >= 1,
    progress: (stats) => ({ current: Math.min(stats.soundsPlayedCount || 0, 1), max: 1 }),
  },
  {
    id: 'streak_3',
    title: '3-Day Consistency',
    emoji: '🔥',
    category: 'Streaks',
    tier: 'SILVER',
    description: 'Maintain a 3-day continuous mindful habit streak.',
    xp: 250,
    check: (stats) => (stats.streak || 0) >= 3,
    progress: (stats) => ({ current: Math.min(stats.streak || 0, 3), max: 3 }),
  },
  {
    id: 'zen_explorer',
    title: 'Zen Explorer',
    emoji: '🧭',
    category: 'Exploration',
    tier: 'SILVER',
    description: 'Try all 4 breathing techniques (Box, 4-7-8, Deep Calm, Resonance).',
    xp: 200,
    check: (stats) => (stats.breathPatternsTried?.length || 0) >= 4,
    progress: (stats) => ({ current: Math.min(stats.breathPatternsTried?.length || 0, 4), max: 4 }),
  },
  {
    id: 'reflective_soul',
    title: 'Reflective Soul',
    emoji: '✍️',
    category: 'Practices',
    tier: 'SILVER',
    description: 'Write 5 therapeutic journal reflections.',
    xp: 250,
    check: (stats) => (stats.journalCount || 0) >= 5,
    progress: (stats) => ({ current: Math.min(stats.journalCount || 0, 5), max: 5 }),
  },
  {
    id: 'emotional_master',
    title: 'Emotional Awareness',
    emoji: '🌈',
    category: 'Practices',
    tier: 'SILVER',
    description: 'Record 5 mood check-ins across your mindfulness journey.',
    xp: 200,
    check: (stats) => (stats.moodCount || 0) >= 5,
    progress: (stats) => ({ current: Math.min(stats.moodCount || 0, 5), max: 5 }),
  },
  {
    id: 'streak_7',
    title: '7-Day Zen Master',
    emoji: '⚡',
    category: 'Streaks',
    tier: 'GOLD',
    description: 'Complete a full 7-day mindful check-in streak.',
    xp: 500,
    check: (stats) => (stats.streak || 0) >= 7,
    progress: (stats) => ({ current: Math.min(stats.streak || 0, 7), max: 7 }),
  },
  {
    id: 'sound_connoisseur',
    title: 'Sound Connoisseur',
    emoji: '🎼',
    category: 'Exploration',
    tier: 'GOLD',
    description: 'Experience at least 5 different ambient soundscapes.',
    xp: 250,
    check: (stats) => (stats.uniqueSoundsList?.length || 0) >= 5,
    progress: (stats) => ({ current: Math.min(stats.uniqueSoundsList?.length || 0, 5), max: 5 }),
  },
  {
    id: 'night_peace',
    title: 'Night Peace',
    emoji: '🌙',
    category: 'Special',
    tier: 'GOLD',
    description: 'Complete a mindful session after 9:00 PM for restful sleep.',
    xp: 150,
    check: (stats) => Boolean(stats.nightSessionCompleted),
    progress: (stats) => ({ current: stats.nightSessionCompleted ? 1 : 0, max: 1 }),
  },
  {
    id: 'mindful_legend',
    title: 'Mindfulness Legend',
    emoji: '👑',
    category: 'Special',
    tier: 'PLATINUM',
    description: 'Reach Level 4 or unlock at least 7 achievement badges.',
    xp: 750,
    check: (stats, unlockedCount = 0, level = 1) => level >= 4 || unlockedCount >= 7,
    progress: (stats, unlockedCount = 0) => ({ current: Math.min(unlockedCount, 7), max: 7 }),
  },
];
