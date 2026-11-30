import { analyzeSentimentWithGemini } from './geminiService.js';

/**
 * Local Psychological & Clinical Sentiment Engine
 * Operates offline with zero latency, supporting English & Hinglish terminology.
 */
export function analyzeTextSentimentLocal(text = '', moodBonus = 0) {
  const lower = (text || '').toLowerCase();

  const positiveWords = [
    'happy', 'grateful', 'peace', 'peaceful', 'love', 'good', 'great', 'excited',
    'proud', 'strong', 'progress', 'relief', 'joy', 'hope', 'hopeful', 'relaxed',
    'calm', 'smile', 'accomplished', 'wonderful', 'blessed', 'content', 'energized',
    'radiant', 'better', 'healing', 'kind', 'win', 'sukoon', 'khush', 'accha',
    'mast', 'badhiya', 'tasalli', 'shanti', 'anand', 'sahaj'
  ];

  const stressfulWords = [
    'stress', 'stressed', 'anxious', 'anxiety', 'tired', 'exhausted', 'sad', 'depressed',
    'overwhelm', 'overwhelmed', 'panic', 'fear', 'afraid', 'worry', 'worried', 'angry',
    'anger', 'hurt', 'lonely', 'fail', 'crying', 'cry', 'hopeless', 'heavy', 'guilt',
    'gussa', 'tension', 'dukhi', 'thak', 'chinta', 'dard', 'rona', 'bechain', 'pareshaan'
  ];

  const reflectiveWords = [
    'thought', 'thinking', 'realize', 'learning', 'understand', 'balance', 'journey',
    'patience', 'wondering', 'reflect', 'future', 'mind', 'trying', 'self', 'koshish', 'sochna'
  ];

  let posCount = 0;
  let negCount = 0;
  let refCount = 0;

  positiveWords.forEach(w => { if (lower.includes(w)) posCount++; });
  stressfulWords.forEach(w => { if (lower.includes(w)) negCount++; });
  reflectiveWords.forEach(w => { if (lower.includes(w)) refCount++; });

  // Baseline 50 with mood bonus and linguistic balance
  let positivityScore = 50 + moodBonus;
  const wordDiff = posCount - negCount;
  positivityScore += wordDiff * 12;
  positivityScore = Math.max(10, Math.min(98, Math.round(positivityScore)));

  // Categorize sentiment
  let sentiment = 'Reflective & Balanced';
  let emotionalTone = 'Grounded, Honest & Introspective';
  let badgeColor = '#3b82f6';
  let emoji = '⛅';

  if (positivityScore >= 68) {
    sentiment = 'Uplifting';
    emotionalTone = 'Joyful, Grateful & Energized';
    badgeColor = '#10b981';
    emoji = '☀️';
  } else if (positivityScore <= 40 || negCount > posCount) {
    sentiment = 'Processing Heavy Feelings';
    emotionalTone = 'Vulnerable, Tender & Seeking Relief';
    badgeColor = '#ef4444';
    emoji = '🌧️';
  }

  // Key life domain themes
  const themes = [];
  if (lower.includes('work') || lower.includes('job') || lower.includes('study') || lower.includes('exam') || lower.includes('college') || lower.includes('padhai')) {
    themes.push('Career & Studies');
  }
  if (lower.includes('sleep') || lower.includes('tired') || lower.includes('exhausted') || lower.includes('bed') || lower.includes('rest') || lower.includes('neend')) {
    themes.push('Rest & Body Energy');
  }
  if (lower.includes('friend') || lower.includes('family') || lower.includes('partner') || lower.includes('people') || lower.includes('relationship')) {
    themes.push('Social Connection');
  }
  if (lower.includes('breath') || lower.includes('walk') || lower.includes('peace') || lower.includes('mindful') || lower.includes('meditation')) {
    themes.push('Mindful Self-Care');
  }
  if (themes.length === 0) {
    themes.push('Inner Reflection', 'Daily Mindset');
  }

  // Supportive therapeutic insight
  let supportiveInsight = "You're taking conscious time to acknowledge your reality. Expressing your true thoughts without judgment is where healing and clarity begin.";
  let recommendedAction = "Take 3 deep breaths and write down one tiny victory from today.";

  if (sentiment.includes('Heavy') || positivityScore <= 40) {
    supportiveInsight = "It takes courage to acknowledge heavy emotions. Remember: having a tough day doesn't mean you're failing—it means your nervous system is asking for rest and gentleness.";
    recommendedAction = "Drink a glass of warm water, soften your shoulders, and try a 3-minute Box Breathing session.";
  } else if (sentiment === 'Uplifting') {
    supportiveInsight = "Your reflection shines with warmth and gratitude. Savoring positive moments helps train your mind toward sustainable optimism and emotional resilience.";
    recommendedAction = "Anchor this good feeling: recall the exact moment today that brought you this joy.";
  }

  return {
    sentiment,
    emotionalTone,
    positivityScore,
    badgeColor,
    emoji,
    themes,
    supportiveInsight,
    recommendedAction,
    source: 'calmspace-nlp-engine',
    analyzedAt: new Date().toISOString()
  };
}

/**
 * High-level sentiment analyzer with Gemini AI primary + smart NLP fallback
 */
export async function analyzeJournalSentiment(text = '', moodValue = 3) {
  const moodBonus = (moodValue - 3) * 12;

  // Try deep AI analysis first
  try {
    const aiResult = await analyzeSentimentWithGemini(text);
    if (aiResult && aiResult.sentiment) {
      return aiResult;
    }
  } catch (err) {
    console.warn('Gemini sentiment analysis failed, falling back to local NLP:', err.message);
  }

  // Fallback to local engine
  return analyzeTextSentimentLocal(text, moodBonus);
}
