import { generateTherapyChatReply } from '../services/geminiService.js';

// Multi-intent conversational smart fallback for zero-downtime offline resilience
function getSmartFallbackReply(userMsg = '') {
  const msg = (userMsg || '').toLowerCase().trim();

  // 1. Greetings
  if (/^(hi|hello|hey|namaste|hlo|helo|sup|yo|good morning|good evening|good afternoon|kaise ho|kya haal|kem cho)\b/i.test(msg) || msg === 'hi' || msg === 'hello') {
    return (
      "Namaste! 🙏 Main hoon CalmBot, CalmSpace par aapka personal mindfulness aur wellness companion.\n\n" +
      "Aap aaj kaisa feel kar rahe hain? Chahe aapko kisi baat ki tension ho, dhyan divert karna ho, ya bas baat karni ho—main hamesha yahan hoon."
    );
  }

  // 2. Identity & capabilities
  if (msg.includes('who are you') || msg.includes('tum kaun ho') || msg.includes('kya ho tum') || msg.includes('what are you') || msg.includes('about you') || msg.includes('kya kar sakte')) {
    return (
      "Main **CalmBot** hoon—CalmSpace app ka AI mindfulness aur emotional wellness guide! 🌿\n\n" +
      "Main aapki in cheezon mein madad kar sakta hoon:\n" +
      "• 🫁 **Breathing Exercises:** Stress ya panic ke waqt guided breathwork.\n" +
      "• 📝 **Journaling & Reframing:** Negative ya overthinking thoughts ko positive angle se dekhna.\n" +
      "• 📊 **Mood Check-ins:** Apne emotions ko samajhna aur track karna.\n" +
      "• 👂 **Safe Listening Space:** Bina kisi judgment ke apne man ki baat share karna.\n\n" +
      "Aap kis cheez par baat karna chahenge?"
    );
  }

  // 3. Anger / Irritation
  if (msg.includes('gussa') || msg.includes('angry') || msg.includes('irritat') || msg.includes('frustrat') || msg.includes('naraz')) {
    return (
      "Gussa aana ek bilkul natural human emotion hai. 🌊 Jab humari expectations toot-ti hain ya cheezein humare according nahi hoti, to frustration hona normal hai.\n\n" +
      "Par yaad rakhein, gusse mein turant react karne se baat bigad sakti hai. Ye 2 steps try karein:\n" +
      "1. Ek glass thanda paani piyein aur 10 seconds ke liye silence hold karein.\n" +
      "2. Apne aap se puchein: *'Kya ye baat 1 hafte baad bhi matter karegi?'*\n\n" +
      "Aapko kis wajah se gussa aa raha hai? Yahan share kar sakte hain."
    );
  }

  // 4. Anxiety / Panic / Stress
  if (msg.includes('breath') || msg.includes('anxiety') || msg.includes('panic') || msg.includes('ghabrahat') || msg.includes('stress') || msg.includes('tension') || msg.includes('darr')) {
    return (
      "Main samajh sakta hoon ki ghabrahat aur anxiety kitni exhausting hoti hai. 🌿 Aap bilkul safe space mein hain.\n\n" +
      "Chaliye mere sath ek 30-second grounding exercise karte hain:\n" +
      "1. Apne aas-paas dekhein aur **3 cheezein** dhoondein jinhe aap dekh sakte hain.\n" +
      "2. Ek gehri saans lein naak se 4 seconds tak... (1... 2... 3... 4)\n" +
      "3. Dhire-dhire muh se saans chodein 6 seconds tak... (1... 2... 3... 4... 5... 6)\n\n" +
      "App ke **Breathe** tab mein jakar Box Breathing bhi try kar sakte hain. Abhi kaisa mehsoos ho raha hai?"
    );
  }

  // 5. Sadness / Heartbreak / Loneliness
  if (msg.includes('sad') || msg.includes('cry') || msg.includes('rona') || msg.includes('lonely') || msg.includes('depress') || msg.includes('dukhi') || msg.includes('akelapan') || msg.includes('breakup')) {
    return (
      "Aapki baat sunkar mujhe bura laga, par main aapke sath hoon. 💙 Rona ya dukhi hona kamzori nahi hai—ye dikhata hai ki aapne kisi cheez ko poore dil se mehsoos kiya tha.\n\n" +
      "Aaj khud par koi dabav mat daliye. Jo ho gaya use change nahi kar sakte, par is waqt khud ko thoda rest aur kindness zaroor de sakte hain.\n\n" +
      "Kya aap thoda aur batana chahenge ki kya hua tha?"
    );
  }

  // 6. Studies / Exams / Career
  if (msg.includes('exam') || msg.includes('padhai') || msg.includes('study') || msg.includes('college') || msg.includes('job') || msg.includes('career') || msg.includes('interview')) {
    return (
      "Padhai aur career ka pressure sach mein bohot heavy lagta hai kabhi-kabhi. 🎯\n\n" +
      "Overwhelm se bachne ke liye bas ek rule yaad rakhiye:\n" +
      "• Poore syllabus ya poore future ki chinta ek sath mat kijiye.\n" +
      "• Sirf agle **25 minutes** par focus kijiye—koi ek chota topic ya target pakad lijiye.\n" +
      "• Har 25 minute ke baad 5 minute ka relax break lein.\n" +
      "• Ek-ek kadam uthane se bada se bada pahad bhi paar ho jata hai.\n\n" +
      "Aap bohot mehnat kar rahe hain, khud par vishwas rakhein!"
    );
  }

  // 7. Sleep / Tiredness
  if (msg.includes('sleep') || msg.includes('neend') || msg.includes('tired') || msg.includes('thak') || msg.includes('insomnia') || msg.includes('night') || msg.includes('so nahi')) {
    return (
      "Acchi neend humari mental health ke liye sabse zaroori hai. 🌙 Agar so nahi pa rahe hain, to ye try karein:\n\n" +
      "• Phone ko bed se thoda door rakh dijiye.\n" +
      "• Kamre ki lights dim ya band kar dein.\n" +
      "• Dimag mein jo bhi thoughts ghoom rahe hain, unhe ek paper par likh kar side mein rakh dein.\n" +
      "• 4-7-8 Breathing: Naak se 4 sec saans lein, 7 sec rokein, aur 8 sec mein chodein.\n\n" +
      "Aankhein band kijiye aur body ko dheela chod dijiye. Shubh ratri! ✨"
    );
  }

  // 8. General empathetic listening fallback
  return (
    `Main aapki baat dhyan se samajh raha hoon: "${userMsg.slice(0, 70)}..." 🌿\n\n` +
    "Mental wellness ka sabse pehla usool hai ki apne man ki baat ko dabane ke bajaye bahar aane dein.\n\n" +
    "Kya aap is baare mein thoda aur khul kar batana chahenge? Ya fir koi calming breathing exercise try karein?"
  );
}

/**
 * POST /api/chat
 * Handles conversational queries with Gemini 3.5 Flash Lite + smart fallback
 */
export async function handleChat(req, res) {
  try {
    const { message, messages } = req.body;
    const userMessage = (message || (messages && messages[messages.length - 1]?.text) || '').trim();

    if (!userMessage) {
      return res.status(400).json({ error: 'Message content is required.' });
    }

    let reply = '';
    let source = 'gemini-ai';

    try {
      reply = await generateTherapyChatReply(messages || [], userMessage);
    } catch (aiError) {
      console.warn('Gemini chat error, switching to smart therapeutic fallback:', aiError.message);
      reply = getSmartFallbackReply(userMessage);
      source = 'smart-therapeutic-fallback';
    }

    return res.json({
      success: true,
      reply,
      source,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    console.error('Chat controller error:', err);
    return res.status(500).json({
      error: 'An unexpected error occurred in CalmBot.',
      details: err.message
    });
  }
}

/**
 * GET /api/chat/prompts
 * Returns curated prompt starters for quick mental health check-ins
 */
export function getSuggestedPrompts(req, res) {
  res.json({
    prompts: [
      "Guide me through a calming breathing exercise.",
      "Help me reframe a stressful thought.",
      "Suggest a gentle evening wind-down routine.",
      "Share an affirmation for self-compassion.",
      "Bhai padhai mein man nahi lag raha kya karu?",
      "Bohot zyada overthinking ho rahi hai."
    ]
  });
}
