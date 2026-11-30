import fetch from 'node-fetch';
import { config } from '../config/env.js';

const THERAPIST_SYSTEM_PROMPT = `
You are CalmBot, the dedicated AI mindfulness guide and therapeutic companion on the CalmSpace platform.

CORE PRINCIPLES & PERSONA:
1. Empathetic & Non-judgmental: Listen deeply, validate feelings first before jumping into solutions.
2. Language Matching:
   - If the user writes in Hinglish (e.g. "aaj padhai me man nahi lag raha", "bohot tension hai"), reply in warm, comforting, natural conversational Hinglish.
   - If the user writes in English, reply in fluent, compassionate English.
   - If the user speaks Hindi (Devanagari), reply in polite, supportive Hindi.
3. Practical Wellness:
   - When appropriate, offer micro-mindfulness steps (e.g. 4-7-8 breathing, 5-4-3-2-1 grounding, 2-minute thought release).
4. Formatting:
   - Use clean, short paragraphs and bullet points for actionable steps.
   - Use warm emojis gently (🌿, 💙, 🧘, ✨).
5. Safety:
   - Never diagnose psychiatric conditions or prescribe medication.
   - If severe crisis or self-harm is detected, offer the Tele-MANAS helpline (14416 / 1800-599-0019) with utmost warmth and care.
`;

/**
 * Generate empathetic AI conversation response using Gemini 3.5 Flash Lite
 */
export async function generateTherapyChatReply(messages = [], latestMessage = '') {
  if (!config.gemini.apiKey) {
    throw new Error('Gemini API key is not configured.');
  }

  // Format conversational context for Gemini API
  const formattedContents = [];

  // Add system instruction at the start of conversation
  formattedContents.push({
    role: 'user',
    parts: [{ text: `[System Instruction for CalmBot]: ${THERAPIST_SYSTEM_PROMPT}\n\nPlease acknowledge and adhere to this persona.` }]
  });
  formattedContents.push({
    role: 'model',
    parts: [{ text: "Understood. I am CalmBot, your warm and empathetic mindfulness companion. I am ready to support you with compassion in English, Hindi, or Hinglish." }]
  });

  // Append recent conversation history (last 8 turns for speed & context)
  const recentHistory = messages.slice(-8);
  for (const m of recentHistory) {
    if (!m.text) continue;
    const role = (m.role === 'user' || m.sender === 'user') ? 'user' : 'model';
    formattedContents.push({
      role,
      parts: [{ text: m.text }]
    });
  }

  // Ensure latest message is present
  if (latestMessage && (!recentHistory.length || recentHistory[recentHistory.length - 1].text !== latestMessage)) {
    formattedContents.push({
      role: 'user',
      parts: [{ text: latestMessage }]
    });
  }

  const endpointUrl = `${config.gemini.endpoint}/${config.gemini.model}:generateContent?key=${config.gemini.apiKey}`;

  const response = await fetch(endpointUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': config.gemini.apiKey
    },
    body: JSON.stringify({
      contents: formattedContents,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 600,
        topP: 0.95
      }
    })
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Gemini API responded with status ${response.status}: ${errorBody}`);
  }

  const data = await response.json();
  const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!replyText) {
    throw new Error('No candidate reply received from Gemini API.');
  }

  return replyText.trim();
}

/**
 * Deep Clinical Psychological Sentiment Analysis using Gemini
 */
export async function analyzeSentimentWithGemini(journalText) {
  if (!config.gemini.apiKey || !journalText) {
    return null;
  }

  const prompt =
    "You are an empathetic clinical psychology AI analyzing a personal journal reflection. " +
    "Analyze the emotional sentiment and return ONLY a valid raw JSON object without markdown or formatting codeblocks:\n" +
    "{\n" +
    '  "sentiment": "Uplifting" | "Reflective & Balanced" | "Processing Heavy Feelings",\n' +
    '  "emotionalTone": "short descriptive phrase (e.g. Hopeful & Calmer, Stressed yet Determined)",\n' +
    '  "positivityScore": number between 10 and 98,\n' +
    '  "badgeColor": hex color code (#10b981 for positive, #3b82f6 for neutral, #ef4444 for heavy),\n' +
    '  "emoji": single appropriate emoji,\n' +
    '  "themes": array of 2-3 short string themes (e.g. ["Career Focus", "Need for Rest"]),\n' +
    '  "supportiveInsight": "2 soothing, validating sentences offering compassionate therapeutic perspective",\n' +
    '  "recommendedAction": "1 simple, actionable micro-mindfulness step"\n' +
    "}\n\n" +
    `Journal Entry: "${journalText}"`;

  const endpointUrl = `${config.gemini.endpoint}/${config.gemini.model}:generateContent?key=${config.gemini.apiKey}`;

  const response = await fetch(endpointUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': config.gemini.apiKey
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 500
      }
    })
  });

  if (!response.ok) {
    throw new Error(`Gemini Sentiment HTTP ${response.status}`);
  }

  const data = await response.json();
  let rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  rawText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();

  const parsed = JSON.parse(rawText);
  return {
    ...parsed,
    source: 'gemini-ai'
  };
}
