// Comprehensive list of psychological and mindfulness affirmations
const AFFIRMATIONS = [
  { id: 1, text: "I give myself permission to pause, breathe, and slow down today.", category: "Peace", author: "Mindful Living" },
  { id: 2, text: "My thoughts are mental events, not permanent truths. I can observe without clinging.", category: "Cognitive Reframing", author: "CBT Wisdom" },
  { id: 3, text: "I have survived difficult days before, and I carry the resilience to handle today.", category: "Inner Strength", author: "Dr. Kristin Neff" },
  { id: 4, text: "Self-compassion means treating myself with the same gentle warmth I offer to a dear friend.", category: "Self-Love", author: "Therapeutic Practice" },
  { id: 5, text: "Small progress is still progress. One conscious, grounded breath is enough for this moment.", category: "Mindfulness", author: "Zen Tradition" },
  { id: 6, text: "I release the heavy pressure to be perfect and lovingly embrace being wonderfully human.", category: "Acceptance", author: "Emotional Wellness" },
  { id: 7, text: "Today I choose peace over overthinking and presence over past worries.", category: "Clarity", author: "CalmSpace" },
  { id: 8, text: "I am worthy of rest, gentleness, and quiet moments of joy.", category: "Nourishment", author: "Mindful Living" },
];

// Verified 24/7 Mental Health Emergency Helplines
const HELPLINES = {
  india: [
    {
      name: "Tele-MANAS (Govt. of India)",
      number: "14416",
      tollFree: "1800-891-4416",
      available: "24/7 Free & Confidential",
      description: "National Tele Mental Health Programme by MoHFW covering all 20+ Indian languages."
    },
    {
      name: "KIRAN Helpline",
      number: "1800-599-0019",
      available: "24/7 Toll-free",
      description: "Dedicated mental health rehabilitation helpline by Department of Empowerment of Persons with Disabilities."
    },
    {
      name: "Vandrevala Foundation",
      number: "+91 9999 666 555",
      available: "24/7 Crisis Support",
      description: "Experienced psychological counseling and crisis intervention via phone and WhatsApp."
    },
    {
      name: "AASRA Suicide Prevention",
      number: "+91 98204 66726",
      available: "24/7 Confidential Support",
      description: "Non-judgmental emotional support for individuals experiencing acute distress."
    }
  ],
  international: [
    { country: "USA & Canada", name: "Suicide & Crisis Lifeline", number: "988", available: "24/7 Call/Text" },
    { country: "United Kingdom", name: "Samaritans", number: "116 123", available: "24/7 Free" },
    { country: "Australia", name: "Lifeline Australia", number: "13 11 14", available: "24/7 Crisis Support" },
    { country: "Global Directory", name: "Befrienders Worldwide", url: "https://www.befrienders.org", available: "Emotional support across 32 countries" }
  ]
};

// Breathing exercise techniques & duration parameters
const BREATHING_TECHNIQUES = [
  {
    id: 'box',
    name: 'Box Breathing (Sama Vritti)',
    description: 'Used by Navy SEALs and yogis to rapidly reset the autonomic nervous system and lower cortisol.',
    pattern: { inhale: 4, hold: 4, exhale: 4, pause: 4 },
    benefits: ['Lowers blood pressure', 'Eliminates acute panic', 'Enhances mental focus']
  },
  {
    id: '478',
    name: '4-7-8 Relaxing Breath',
    description: 'Dr. Andrew Weil method that acts as a natural tranquilizer for the nervous system.',
    pattern: { inhale: 4, hold: 7, exhale: 8, pause: 0 },
    benefits: ['Reduces insomnia', 'Soothes evening anxiety', 'Balances heart rate']
  },
  {
    id: 'calm',
    name: 'Deep Calming Flow',
    description: 'Extended exhale technique that activates the vagus nerve and triggers the parasympathetic rest response.',
    pattern: { inhale: 4, hold: 2, exhale: 6, pause: 2 },
    benefits: ['Grounds racing thoughts', 'Eases physical tension', 'Restores calm composure']
  },
  {
    id: 'energize',
    name: 'Pranayama Energizer',
    description: 'Gentle rhythmic breathing designed to awaken sluggish morning mental energy without caffeine.',
    pattern: { inhale: 4, hold: 0, exhale: 4, pause: 0 },
    benefits: ['Boosts oxygen intake', 'Alleviates brain fog', 'Increases alertness']
  }
];

/**
 * GET /api/wellness/affirmations/today
 * Dynamically picks daily affirmation based on the day of the year
 */
export function getTodayAffirmation(req, res) {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const diff = now - startOfYear;
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

  const selected = AFFIRMATIONS[dayOfYear % AFFIRMATIONS.length];
  return res.json({
    success: true,
    date: now.toISOString().split('T')[0],
    affirmation: selected
  });
}

/**
 * GET /api/wellness/affirmations
 * Returns full affirmations library
 */
export function getAllAffirmations(req, res) {
  return res.json({
    success: true,
    count: AFFIRMATIONS.length,
    affirmations: AFFIRMATIONS
  });
}

/**
 * GET /api/wellness/helplines
 * Returns verified national and international crisis numbers
 */
export function getEmergencyHelplines(req, res) {
  return res.json({
    success: true,
    disclaimer: "If you or someone you know is in immediate life-threatening physical danger, please contact local emergency emergency services immediately.",
    ...HELPLINES
  });
}

/**
 * GET /api/wellness/breathing-guides
 * Returns available breathwork patterns and guided timings
 */
export function getBreathingGuides(req, res) {
  return res.json({
    success: true,
    techniques: BREATHING_TECHNIQUES
  });
}
