// ── Client-side Real-time Sentiment & Psychology Analyzer ─────────────────

export function analyzeJournalSentimentLocal(text, chosenMoodValue = 3) {
  const lower = (text || '').toLowerCase();

  const positiveWords = [
    'happy', 'grateful', 'peace', 'peaceful', 'love', 'good', 'great', 'excited',
    'proud', 'strong', 'progress', 'relief', 'joy', 'hope', 'hopeful', 'relaxed',
    'calm', 'smile', 'accomplished', 'wonderful', 'blessed', 'content', 'energized',
    'radiant', 'better', 'healing', 'kind', 'win', 'sukoon', 'khush', 'accha', 'mast', 'badhiya'
  ];

  const stressfulWords = [
    'stress', 'stressed', 'anxious', 'anxiety', 'tired', 'exhausted', 'sad', 'depressed',
    'overwhelm', 'overwhelmed', 'panic', 'fear', 'afraid', 'worry', 'worried', 'angry',
    'anger', 'hurt', 'lonely', 'fail', 'crying', 'cry', 'hopeless', 'heavy', 'guilt',
    'gussa', 'tension', 'dukhi', 'thak', 'chinta', 'dard', 'rona'
  ];

  const reflectiveWords = [
    'thought', 'thinking', 'realize', 'learning', 'understand', 'balance', 'journey',
    'patience', 'wondering', 'reflect', 'future', 'mind', 'trying', 'self'
  ];

  let posCount = 0;
  let negCount = 0;
  let refCount = 0;

  positiveWords.forEach(w => { if (lower.includes(w)) posCount++; });
  stressfulWords.forEach(w => { if (lower.includes(w)) negCount++; });
  reflectiveWords.forEach(w => { if (lower.includes(w)) refCount++; });

  // Mood influence (1 to 5)
  const moodBonus = (chosenMoodValue - 3) * 15; // -30 to +30

  let positivityScore = 50 + moodBonus;
  const wordDiff = posCount - negCount;
  positivityScore += wordDiff * 12;
  positivityScore = Math.max(10, Math.min(98, Math.round(positivityScore)));

  // Categorization
  let sentiment = 'Reflective & Balanced';
  let emotionalTone = 'Grounded, Honest & Introspective';
  let badgeColor = '#3b82f6';
  let emoji = '⛅';

  if (positivityScore >= 68 || chosenMoodValue >= 4) {
    sentiment = 'Uplifting';
    emotionalTone = 'Joyful, Grateful & Energized';
    badgeColor = '#10b981';
    emoji = '☀️';
  } else if (positivityScore <= 40 || chosenMoodValue <= 2) {
    sentiment = 'Processing Heavy Feelings';
    emotionalTone = 'Vulnerable, Tender & Seeking Relief';
    badgeColor = '#ef4444';
    emoji = '🌧️';
  }

  // Detected Themes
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
  if (themes.length === 0) themes.push('Inner Reflection', 'Daily Mindset');

  // Therapeutic Insight
  let supportiveInsight = "You're taking conscious time to acknowledge your reality. Expressing your true thoughts without judgment is where healing and clarity begin.";
  let recommendedAction = "Take 3 deep breaths and write down one tiny victory from today.";

  if (sentiment.includes('Heavy') || chosenMoodValue <= 2) {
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
    analyzedAt: new Date().toISOString()
  };
}

// Direct Gemini API Caller for Sentiment
export async function analyzeJournalWithGemini(text, apiKey) {
  if (!apiKey || !text) return null;
  const prompt =
    "You are an empathetic, clinical psychologist assistant analyzing a personal journal entry. " +
    "Analyze the emotional sentiment and return ONLY a valid JSON object without markdown formatting:\n" +
    "{\n" +
    '  "sentiment": "Uplifting" | "Reflective & Balanced" | "Processing Heavy Feelings",\n' +
    '  "emotionalTone": "short descriptive phrase (e.g. Hopeful & Calmer, Stressed yet Determined)",\n' +
    '  "positivityScore": number between 10 and 98,\n' +
    '  "badgeColor": hex color (#10b981 for positive, #3b82f6 for neutral, #ef4444 for stress),\n' +
    '  "emoji": single appropriate emoji,\n' +
    '  "themes": array of 2-3 short string themes,\n' +
    '  "supportiveInsight": "2 soothing, validating sentences offering compassionate therapeutic perspective",\n' +
    '  "recommendedAction": "1 simple, actionable micro-mindfulness step"\n' +
    "}\n\n" +
    `Journal Text: "${text}"`;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`;
    const r = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    if (r.ok) {
      const json = await r.json();
      let rawOutput = json.candidates?.[0]?.content?.parts?.[0]?.text || '';
      rawOutput = rawOutput.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(rawOutput);
      if (parsed && parsed.sentiment) {
        return { ...parsed, source: 'gemini-ai' };
      }
    }
  } catch (err) {
    console.warn('Direct Gemini sentiment fetch error, using local engine:', err);
  }
  return null;
}
