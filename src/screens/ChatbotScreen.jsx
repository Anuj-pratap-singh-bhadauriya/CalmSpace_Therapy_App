import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { FirebaseContext } from '../context/FirebaseContext';
import { useGamification } from '../context/GamificationContext';
import { fetchWithRetry } from '../utils/apiHelpers';

const styles = {
  page: {
    minHeight: '100vh',
    padding: '48px 24px 96px',
    background: 'linear-gradient(135deg, #eef2ff 0%, #f8fafc 50%, #e0f2fe 100%)',
    display: 'flex',
    justifyContent: 'center',
  },
  container: {
    width: '100%',
    maxWidth: 960,
    display: 'flex',
    flexDirection: 'column',
    gap: 28,
  },
  hero: {
    borderRadius: 28,
    padding: 36,
    background: 'rgba(255,255,255,0.82)',
    boxShadow: '0 24px 60px rgba(15, 23, 42, 0.12)',
    backdropFilter: 'blur(22px)',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  heroTitle: {
    margin: 0,
    fontSize: 34,
    fontWeight: 700,
    color: '#1e1b4b',
  },
  heroSubtitle: {
    margin: 0,
    fontSize: 18,
    color: '#475569',
  },
  chatShell: {
    borderRadius: 28,
    background: '#fff',
    padding: 0,
    boxShadow: '0 24px 60px rgba(15, 23, 42, 0.10)',
    display: 'flex',
    flexDirection: 'column',
    minHeight: 540,
  },
  chatHeader: {
    padding: '26px 32px',
    borderBottom: '1px solid rgba(148,163,184,0.25)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 16,
  },
  statusPill: {
    padding: '6px 12px',
    borderRadius: 999,
    background: 'rgba(34,197,94,0.12)',
    color: '#047857',
    fontSize: 12,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: 0.06,
  },
  chatBody: {
    flex: 1,
    padding: '32px 32px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: 18,
    overflowY: 'auto',
    background: 'linear-gradient(180deg, rgba(248,250,252,1) 0%, rgba(224,242,254,0.35) 40%, rgba(255,255,255,1) 100%)',
  },
  footer: {
    padding: '20px 24px 24px',
    borderTop: '1px solid rgba(148,163,184,0.25)',
    display: 'flex',
    alignItems: 'flex-end',
    gap: 16,
    background: '#f8fafc',
    borderRadius: '0 0 28px 28px',
  },
  inputWrapper: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  textArea: {
    width: '100%',
    minHeight: 64,
    maxHeight: 140,
    borderRadius: 18,
    border: '1px solid rgba(148,163,184,0.45)',
    padding: '14px 18px',
    fontSize: 15,
    lineHeight: 1.5,
    resize: 'vertical',
    background: '#fff',
    color: '#0f172a',
    boxShadow: 'inset 0 1px 2px rgba(15, 23, 42, 0.05)',
  },
  sendButton: disabled => ({
    border: 'none',
    borderRadius: 999,
    padding: '14px 22px',
    fontSize: 15,
    fontWeight: 600,
    cursor: disabled ? 'not-allowed' : 'pointer',
    background: disabled ? 'rgba(148,163,184,0.3)' : 'linear-gradient(110deg,#6366f1 0%,#a855f7 100%)',
    color: '#fff',
    boxShadow: disabled ? 'none' : '0 12px 30px rgba(99, 102, 241, 0.32)',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  }),
  helperText: {
    fontSize: 13,
    color: '#64748b',
  },
  messageRow: align => ({
    display: 'flex',
    justifyContent: align === 'right' ? 'flex-end' : 'flex-start',
  }),
  bubble: role => ({
    maxWidth: '72%',
    padding: '14px 18px',
    borderRadius: role === 'model' ? '18px 18px 18px 6px' : '18px 18px 6px 18px',
    background:
      role === 'model'
        ? 'linear-gradient(135deg, rgba(79,70,229,0.15) 0%, rgba(129,140,248,0.35) 100%)'
        : 'linear-gradient(135deg, rgba(56,189,248,0.2) 0%, rgba(45,212,191,0.24) 100%)',
    color: '#0f172a',
    boxShadow: '0 12px 24px rgba(15, 23, 42, 0.10)',
    lineHeight: 1.6,
    fontSize: 15,
    whiteSpace: 'pre-wrap',
  }),
  suggestedPrompts: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 12,
    padding: '0 32px 24px',
  },
  promptPill: {
    border: '1px solid rgba(99,102,241,0.18)',
    borderRadius: 999,
    padding: '10px 16px',
    background: '#fff',
    cursor: 'pointer',
    fontSize: 14,
    color: '#4338ca',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
};

const suggestedPrompts = [
  'Guide me through a calming breathing exercise.',
  'Help me reframe a stressful thought.',
  'Suggest a gentle evening wind-down routine.',
  'Share an affirmation for self-compassion.',
];

// Intelligent compassionate therapeutic responses (Hinglish + Hindi + English support)
function getTherapeuticResponse(prompt) {
  const raw = (prompt || '').trim();
  const p = raw.toLowerCase();

  // 1. Casual Chat / "Kaise ho" / "Tu kaisa hai" / "Aur bata"
  if (
    p.includes('tu kaisa') ||
    p.includes('tu kesa') ||
    p.includes('kaisa hai') ||
    p.includes('kaise ho') ||
    p.includes('kya haal') ||
    p.includes('aur bata') ||
    p.includes('aur bta') ||
    p.includes('kya chal raha') ||
    p.includes('kya kr rha') ||
    p.includes('how are you')
  ) {
    return "Main bilkul badhiya aur calm hoon! 🌿 Aapke sath CalmSpace par jud kar bohot accha laga. Aap batao bhai, aapka din kaisa ja raha hai? Koi khas baat ya man mein koi chinta?";
  }

  // 2. Greetings
  if (
    p.includes('hi') ||
    p.includes('hello') ||
    p.includes('hey') ||
    p.includes('namaste') ||
    p.includes('hlo') ||
    p.includes('yo') ||
    p.includes('good morning') ||
    p.includes('good evening')
  ) {
    return "Namaste! 🙏 Main CalmBot hoon, aapka mindfulness aur wellness companion. Aap aaj kaisa mehsoos kar rahe hain? Chahe koi tension ho ya bas normal baat karni ho, main sunne ke liye bilkul ready hoon.";
  }

  // 3. Positive / "Theek hoon" / "Mast" / "Badhiya"
  if (p.includes('mast') || p.includes('badhiya') || p.includes('theek') || p.includes('sahi') || p.includes('all good') || p.includes('fine')) {
    return "Sunkar bohot sukoon mila! ✨ Jab hum andar se acha feel karte hain to aas-paas ka mahaul bhi positive lagta hai. Aaj din mein kuch exciting ya interesting kiya aapne?";
  }

  // 4. Who are you / Identity
  if (p.includes('who are you') || p.includes('tum kaun ho') || p.includes('kya ho tum') || p.includes('what are you') || p.includes('about you') || p.includes('kya kar sakte')) {
    return "Main **CalmBot** hoon—CalmSpace app ka AI mindfulness aur emotional wellness guide! 🌿\n\nMain aapki in cheezon mein madad kar sakta hoon:\n• 🫁 **Breathing Exercises:** Stress ya panic ke waqt guided breathwork.\n• 📝 **Journaling & Reframing:** Negative thoughts ko positive angle se dekhna.\n• 📊 **Mood Tracking:** Apne emotions ko samajhna aur note karna.\n• 👂 **Safe Listening Space:** Bina kisi judgment ke apne man ki baat share karna.\n\nAap kis baare mein baat karna chahenge?";
  }

  // 5. Anger / Gussa
  if (p.includes('gussa') || p.includes('angry') || p.includes('irritat') || p.includes('frustrat') || p.includes('naraz')) {
    return "Gussa aana bilkul natural emotion hai. 🌊 Jab cheezein humari expectations ke mutabik nahi hoti to frustration hona aam baat hai.\n\nThoda shaant hone ke liye ye try kijiye:\n1. Ek glass thanda paani piyein aur 10 seconds deep breathing karein.\n2. Apne aap se puchein: 'Kya ye baat 1 hafte baad bhi utni hi badi lagegi?'\n\nAapko kis baat par gussa aa raha hai? Yahan share kar sakte hain.";
  }

  // 6. Breathing / Calm / Anxiety / Tension
  if (p.includes('breathing') || p.includes('breath') || p.includes('calm') || p.includes('exercise') || p.includes('tension') || p.includes('anxiety') || p.includes('panic') || p.includes('ghabrahat')) {
    return "Chaliye mere sath ek 30-second grounding pause lete hain: 🌿\n\n1. Apne kandhon ko dheela chhodein.\n2. Naak se 4 seconds gehri saans lein... (1... 2... 3... 4)\n3. Saans ko 4 seconds rokein... (1... 2... 3... 4)\n4. Dhire-dhire muh se 6 seconds mein saans bahar nikalein.\n\nAap bilkul surakshit space mein hain. App ke 'Breathe' tab mein jakar interactive timer bhi try kar sakte hain. Abhi kaisa lag raha hai?";
  }

  // 7. Sad / Lonely / Cry / Heartbreak
  if (p.includes('sad') || p.includes('cry') || p.includes('rona') || p.includes('lonely') || p.includes('depress') || p.includes('dukhi') || p.includes('akelapan') || p.includes('breakup')) {
    return "Main aapki feeling ko samajh sakta hoon, aur main aapke sath hoon. 💙 Dukhi hona ya rona koi kamzori nahi hai—ye batata hai ki aapne kisi cheez ko poore dil se mehsoos kiya tha.\n\nIs waqt khud par koi dabav mat daliye. Jo ho gaya use hum badal nahi sakte, par is pal mein khud ko kindness zaroor de sakte hain.\n\nKya aap thoda aur batana chahenge?";
  }

  // 8. Study / Exam / Career / Job
  if (p.includes('exam') || p.includes('padhai') || p.includes('study') || p.includes('college') || p.includes('job') || p.includes('career') || p.includes('interview')) {
    return "Padhai aur career ka pressure bohot heavy lagta hai kabhi-kabhi. 🎯\n\nEk sath poore future ki chinta mat kijiye:\n• Sirf agle 25 minutes ka ek chota target banaiye.\n• Har 25 minute ke baad 5 minute ka relax break lein.\n• Ek-ek kadam uthane se bada se bada pahad bhi paar ho jata hai.\n\nAap bohot mehnat kar rahe hain, khud par vishwas rakhein!";
  }

  // 9. Sleep / Night / Tired
  if (p.includes('evening') || p.includes('routine') || p.includes('sleep') || p.includes('night') || p.includes('wind-down') || p.includes('neend') || p.includes('thak')) {
    return "Ek sukoon bhari neend ke liye gentle routine: 🌙\n\n1. Sone se 20 minute pehle phone aur screen ko side mein rakh dein.\n2. Dimag mein chal rahe sabhi thoughts ko ek notebook par likh lein taaki dimag unhe carry na kare.\n3. 4-7-8 Breathing kijiye: 4s inhale, 7s hold, 8s slow exhale.\n\nRest deeply, aapne aaj bohot mehnat ki hai. Shubh ratri! ✨";
  }

  // 10. Jokes / Fun
  if (p.includes('joke') || p.includes('hasao') || p.includes('funny')) {
    return "Chaliye thodi smile laate hain! 😄\n\nTeacher: 'Batao sabse tezi se udne wala pakshi kaunsa hai?'\nStudent: 'Wo to sir wo hai jiske peeche kutta pada ho!' 😂\n\nMuskurate rahiye, mushkil se mushkil waqt bhi guzar jata hai!";
  }

  // 11. Conversational Reply
  return `Aapki baat suni maine. 🌿 CalmSpace mein hum hamesha mindful aur positive rehne ki koshish karte hain.\n\nAap is baare mein thoda aur khul kar batana chahenge? Ya fir koi calming breathing exercise ya mood track karein?`;
}

const extractTextFromResponse = data => {
  if (!data) return null;
  if (typeof data === 'string') return data;
  if (data.candidates && data.candidates.length) {
    const candidate = data.candidates[0];
    if (candidate.output) return candidate.output;
    if (Array.isArray(candidate.content)) {
      const text = candidate.content.map(item => item.text || item.output || '').join('').trim();
      if (text) return text;
    }
    if (candidate.content?.parts?.length) {
      const combined = candidate.content.parts.map(part => part.text || part.output || '').join('').trim();
      if (combined) return combined;
    }
    if (candidate.text) return candidate.text;
  }
  if (data.output && data.output.length) {
    return data.output.map(o => (o.content || []).map(c => c.text || '').join('')).join('\n') || null;
  }
  if (data.result && data.result.output) {
    return JSON.stringify(data.result.output);
  }
  if (data.text) return data.text;
  return JSON.stringify(data);
};

export default function ChatbotScreen() {
  const { auth } = useContext(FirebaseContext);
  const { trackAction } = useGamification();
  const [messages, setMessages] = useState([
    { role: 'model', text: "Hello! I'm CalmBot, your calm assistant. How can I support you today?" },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const isGuest = auth?.currentUser?.isAnonymous;
  const displayName = auth?.currentUser?.displayName?.split(' ')[0] || (isGuest ? 'Guest' : 'Friend');

  const handleSend = async (promptOverride) => {
    const outbound = typeof promptOverride === 'string' ? promptOverride : input;
    if (!outbound.trim() || loading) return;

    const userMessage = { role: 'user', text: outbound.trim() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    trackAction('CHAT_SENT');

    try {
      let botText = null;

      // 1. First, call our secure Node.js + Express backend API
      try {
        const backendRes = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: outbound })
        });
        if (backendRes.ok) {
          const data = await backendRes.json();
          if (data?.reply) {
            botText = data.reply;
          }
        }
      } catch (backendErr) {
        console.warn('Node.js backend /api/chat not reached, checking client key:', backendErr);
      }

      // 2. Direct Gemini AI (Official Google Active Model)
      if (!botText) {
        const clientKey = import.meta.env.VITE_GEMINI_API_KEY || "";
        if (clientKey) {
          const modelsToTry = ['gemini-3.5-flash-lite', 'gemini-3.5-flash', 'gemini-3-flash-preview'];
          const sysPrompt = "You are CalmBot, an empathetic, supportive, and non-judgmental mindfulness and wellness companion for CalmSpace. Keep answers warm, comforting, practical, and conversational. Always reply in the exact language (Hindi, Hinglish, or English) that the user speaks to you in.";
          const payload = {
            contents: [{ parts: [{ text: `${sysPrompt}\n\nUser: ${outbound}` }] }]
          };

          for (const model of modelsToTry) {
            try {
              const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(clientKey)}`;
              const r = await fetch(url, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'x-goog-api-key': clientKey
                },
                body: JSON.stringify(payload)
              });
              if (r.ok) {
                const resJson = await r.json();
                const candidateText = resJson.candidates?.[0]?.content?.parts?.[0]?.text;
                if (candidateText) {
                  botText = candidateText;
                  break;
                }
              } else {
                const errJson = await r.json().catch(() => null);
                console.warn(`Gemini model ${model} status ${r.status}:`, errJson);
              }
            } catch (geminiClientErr) {
              console.warn(`Client Gemini call error on ${model}:`, geminiClientErr);
            }
          }
        }
      }

      // 3. Fallback: compassionate therapeutic engine
      if (!botText) {
        await new Promise(resolve => setTimeout(resolve, 600));
        botText = getTherapeuticResponse(outbound);
      }

      setMessages(prev => [...prev, { role: 'model', text: botText }]);
    } catch (e) {
      console.error('Chatbot error', e);
      setMessages(prev => [...prev, { role: 'model', text: getTherapeuticResponse(outbound) }]);
    }
    setLoading(false);
  };

  const handleKeyDown = event => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  const promptList = useMemo(() => suggestedPrompts, []);

  return (
    <div style={styles.page} className="responsive-page">
      <div style={styles.container}>
        <section style={styles.hero} className="responsive-hero">
          <h1 style={styles.heroTitle}>CalmBot Companion</h1>
          <p style={styles.heroSubtitle}>
            Hi {displayName}, I'm here to offer grounding exercises, reframes, and supportive reflections whenever you need them.
          </p>
        </section>

        <section style={styles.chatShell}>
          <header style={styles.chatHeader}>
            <div>
              <h2 style={{ margin: 0, fontSize: 20, color: '#312e81' }}>Live conversation</h2>
              <span style={{ fontSize: 13, color: '#64748b' }}>Responses are confidential and tailored to your prompt.</span>
            </div>
            <span style={styles.statusPill}>Available</span>
          </header>

          <div style={styles.chatBody}>
            {messages.map((message, index) => (
              <div key={index} style={styles.messageRow(message.role === 'user' ? 'right' : 'left')}>
                <div style={styles.bubble(message.role)}>{message.text}</div>
              </div>
            ))}
            {loading ? (
              <div style={styles.messageRow('left')}>
                <div style={{ ...styles.bubble('model'), display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#6366f1', opacity: 0.6 }} />
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#6366f1', opacity: 0.8 }} />
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#6366f1', opacity: 1 }} />
                  <span>CalmBot is thinking...</span>
                </div>
              </div>
            ) : null}
            <div ref={endRef} />
          </div>

          <div style={styles.suggestedPrompts}>
            {promptList.map(prompt => (
              <button
                key={prompt}
                type="button"
                style={styles.promptPill}
                onClick={() => {
                  setInput(prompt);
                  textareaRef.current?.focus();
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 12px 24px rgba(99,102,241,0.24)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 0 0 rgba(0,0,0,0)';
                }}
              >
                {prompt}
              </button>
            ))}
          </div>

          <footer style={styles.footer}>
            <div style={styles.inputWrapper}>
              <textarea
                ref={textareaRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                style={styles.textArea}
                placeholder="Type your question, reflection, or request for support..."
              />
              <span style={styles.helperText}>Press Enter to send • Shift + Enter for a new line</span>
            </div>
            <button
              type="button"
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              style={styles.sendButton(loading || !input.trim())}
              onMouseEnter={e => {
                if (loading || !input.trim()) return;
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 18px 40px rgba(99, 102, 241, 0.36)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = styles.sendButton(false).boxShadow;
              }}
            >
              {loading ? 'Sending...' : 'Send'}
            </button>
          </footer>
        </section>
      </div>
    </div>
  );
}
