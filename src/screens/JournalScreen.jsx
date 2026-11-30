import React, { useContext, useEffect, useMemo, useState } from 'react';
import { collection, query, onSnapshot, addDoc, doc, deleteDoc } from 'firebase/firestore';
import { FirebaseContext } from '../context/FirebaseContext';
import { useGamification } from '../context/GamificationContext';
import { analyzeJournalSentimentLocal, analyzeJournalWithGemini } from '../utils/sentimentEngine';

const moodOptions = [
  { value: 1, title: 'Drained', description: 'Low energy & heavy', emoji: '🌧️', accent: '#f43f5e', bg: '#fee2e2' },
  { value: 2, title: 'Reflective', description: 'Quiet & seeking balance', emoji: '⛅', accent: '#f97316', bg: '#ffedd5' },
  { value: 3, title: 'Steady', description: 'Centered & present', emoji: '🌿', accent: '#6366f1', bg: '#e0e7ff' },
  { value: 4, title: 'Uplifted', description: 'Light & optimistic', emoji: '🌤️', accent: '#22c55e', bg: '#dcfce7' },
  { value: 5, title: 'Radiant', description: 'Joyful & expansive', emoji: '✨', accent: '#eab308', bg: '#fef9c3' },
];

const GUIDED_PROMPTS = [
  { label: '🌟 Gratitude', text: 'Three simple things I am grateful for today:\n1. \n2. \n3. ' },
  { label: '💭 Letting Go', text: 'Something that stressed me today and how I can gently release it:\n' },
  { label: '🌱 Self-Kindness', text: 'If my best friend had the day I had, what loving advice would I offer them?\n' },
  { label: '🎯 Small Wins', text: 'One small effort or win I am genuinely proud of today:\n' },
  { label: '🌙 Evening Wind-down', text: 'How does my body feel right now, and what does it need to rest?\n' },
];

const formatDate = (value, withTime = false) => {
  if (!value) return 'Just now';
  const date = value.toDate ? value.toDate() : new Date(value);
  const options = withTime
    ? { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: 'numeric' }
    : { month: 'long', day: 'numeric', year: 'numeric' };
  return isNaN(date.getTime()) ? 'Just now' : date.toLocaleString(undefined, options);
};

export default function JournalScreen() {
  const { db, auth } = useContext(FirebaseContext);
  const { trackAction } = useGamification();

  const [entries, setEntries] = useState(() => {
    try {
      const saved = localStorage.getItem('calmspace_journals');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [newEntry, setNewEntry] = useState('');
  const [mood, setMood] = useState(3);
  const [loading, setLoading] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [expandedInsights, setExpandedInsights] = useState({});

  // Filter & Search states
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMood, setFilterMood] = useState('ALL');

  // Word count & reading time
  const wordCount = newEntry.trim() ? newEntry.trim().split(/\s+/).length : 0;
  const readTime = Math.max(1, Math.ceil(wordCount / 180));

  // Sync with Firestore
  useEffect(() => {
    if (!auth?.currentUser || !db || auth.currentUser.isAnonymous) return;
    try {
      const journalRef = collection(db, `artifacts/default-calmspace-app/users/${auth.currentUser.uid}/journalEntries`);
      const q = query(journalRef);
      const unsub = onSnapshot(q, snap => {
        if (!snap.empty) {
          const fetched = snap.docs
            .map(d => ({ id: d.id, firestoreId: d.id, ...d.data() }))
            .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
          setEntries(fetched);
          localStorage.setItem('calmspace_journals', JSON.stringify(fetched));
        }
      }, err => console.warn('Firestore journal listener warning:', err));
      return unsub;
    } catch (e) {
      console.warn('Firestore journal setup error:', e);
    }
  }, [db, auth]);

  // AI Sentiment & Tone Analysis
  const handleAnalyzeSentiment = async () => {
    if (analyzing) return;
    setAnalyzing(true);

    const currentMoodObj = moodOptions.find(m => m.value === mood) || moodOptions[2];
    const textToAnalyze = newEntry.trim() || `I am feeling ${currentMoodObj.title} today (${currentMoodObj.description}). ${currentMoodObj.emoji}`;

    if (!newEntry.trim()) {
      setNewEntry(`Feeling ${currentMoodObj.title} ${currentMoodObj.emoji} - ${currentMoodObj.description}.`);
    }

    let analysisResult = null;

    // 1. Try backend server if running
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);
      const res = await fetch('/api/journal/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToAnalyze }),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        analysisResult = await res.json();
      }
    } catch (err) {
      // Backend not running or slow
    }

    // 2. Direct Gemini API if backend offline
    if (!analysisResult) {
      const clientApiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
      if (clientApiKey) {
        try {
          analysisResult = await analyzeJournalWithGemini(textToAnalyze, clientApiKey);
        } catch (e) {
          console.warn('Direct Gemini analysis error:', e);
        }
      }
    }

    // 3. Fallback to resilient local psychological analysis
    if (!analysisResult) {
      analysisResult = analyzeJournalSentimentLocal(textToAnalyze, mood);
    }

    setCurrentAnalysis(analysisResult);
    setAnalyzing(false);
  };

  const applyPrompt = (promptText) => {
    if (newEntry.trim()) {
      setNewEntry(prev => prev + '\n\n' + promptText);
    } else {
      setNewEntry(promptText);
    }
    setCurrentAnalysis(null);
  };

  const toggleInsight = (id) => {
    setExpandedInsights(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Save entry
  const save = async () => {
    if (loading) return;
    setLoading(true);

    const currentMoodObj = moodOptions.find(m => m.value === mood) || moodOptions[2];
    const text = newEntry.trim() || `Checked in feeling ${currentMoodObj.title} ${currentMoodObj.emoji}. ${currentMoodObj.description}.`;

    // 0ms instant analysis generation
    let analysisToSave = currentAnalysis;
    if (!analysisToSave) {
      analysisToSave = analyzeJournalSentimentLocal(text, mood);
    }

    const newJournal = {
      id: 'journal-' + Date.now(),
      text,
      mood,
      date: new Date().toISOString(),
      analysis: analysisToSave || null
    };

    // Instant local save
    setEntries(prev => {
      const updated = [newJournal, ...prev];
      try {
        localStorage.setItem('calmspace_journals', JSON.stringify(updated));
      } catch (e) {
        console.warn('Storage journal save error', e);
      }
      return updated;
    });

    setNewEntry('');
    setMood(3);
    setCurrentAnalysis(null);
    setLoading(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
    trackAction('JOURNAL_CREATED');

    // Sync to Firestore quietly in the background without blocking UI
    if (auth?.currentUser && db && !auth.currentUser.isAnonymous) {
      try {
        const journalRef = collection(db, `artifacts/default-calmspace-app/users/${auth.currentUser.uid}/journalEntries`);
        addDoc(journalRef, {
          text,
          mood,
          date: new Date(),
          analysis: analysisToSave || null
        }).catch(e => console.warn('Background Firestore journal save error:', e));
      } catch (e) {
        console.warn('Firestore journal save error:', e);
      }
    }
  };

  // Delete entry
  const handleDelete = async (id, firestoreId) => {
    if (!window.confirm('Are you sure you want to delete this reflection?')) return;
    const updated = entries.filter(e => e.id !== id);
    setEntries(updated);
    try {
      localStorage.setItem('calmspace_journals', JSON.stringify(updated));
    } catch (e) {
      console.warn('Storage error', e);
    }

    if (auth?.currentUser && db && firestoreId) {
      try {
        await deleteDoc(doc(db, `artifacts/default-calmspace-app/users/${auth.currentUser.uid}/journalEntries`, firestoreId));
      } catch (e) {
        console.warn('Firestore delete error', e);
      }
    }
  };

  // Export all reflections as text file
  const handleExport = () => {
    if (!entries.length) {
      alert('No reflections to export yet!');
      return;
    }
    const content = entries.map((e, i) => {
      const moodName = moodOptions.find(m => m.value === e.mood)?.title || 'Steady';
      const d = formatDate(e.date, true);
      const tone = e.analysis ? `\n[AI Sentiment: ${e.analysis.sentiment} | Tone: ${e.analysis.emotionalTone}]` : '';
      return `========================================\nEntry #${entries.length - i} — ${d}\nMood: ${moodName}${tone}\n----------------------------------------\n${e.text}\n`;
    }).join('\n\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CalmSpace_My_Reflections_${new Date().toISOString().split('T')[0]}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Filtered entries
  const filteredEntries = useMemo(() => {
    return entries.filter(e => {
      const matchesSearch = !searchTerm.trim() || e.text.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesMood = filterMood === 'ALL' || e.mood === filterMood;
      return matchesSearch && matchesMood;
    });
  }, [entries, searchTerm, filterMood]);

  return (
    <div style={styles.page} className="responsive-page">
      <div style={styles.content}>

        {/* ── Header ── */}
        <section style={styles.hero} className="responsive-hero">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <h1 style={styles.heroTitle}>Mindful Reflection Journal</h1>
              <p style={styles.heroSubtitle}>
                Capture what's on your heart without filter or expectation. Expressing yourself builds calm, resilience, and emotional clarity.
              </p>
            </div>
            {entries.length > 0 && (
              <button
                type="button"
                onClick={handleExport}
                style={styles.exportBtn}
                title="Download all reflections as a text backup"
              >
                📥 Export All Reflections
              </button>
            )}
          </div>
        </section>

        {/* ── Main Two-Column Layout ── */}
        <section style={styles.layout} className="responsive-grid-two">

          {/* ── LEFT: Check-in & Write Form ── */}
          <div style={styles.card} className="responsive-card">
            <div>
              <h2 style={styles.sectionTitle}>Check in with yourself</h2>
              <p style={styles.sectionSubtitle}>
                How are you feeling in your body and mind right now?
              </p>
            </div>

            {/* Mood selector buttons */}
            <div style={styles.moodGrid} className="responsive-mood-grid">
              {moodOptions.map(option => {
                const active = option.value === mood;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setMood(option.value)}
                    style={{
                      ...styles.moodButton,
                      border: active ? `2px solid ${option.accent}` : '1.5px solid rgba(148, 163, 184, 0.25)',
                      background: active ? option.bg : 'rgba(255, 255, 255, 0.7)',
                      transform: active ? 'scale(1.02)' : 'none',
                    }}
                  >
                    <span style={{ fontSize: 26 }}>{option.emoji}</span>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#1e1b4b' }}>{option.title}</span>
                    <span style={{ fontSize: 11, color: '#64748b', lineHeight: 1.3 }}>{option.description}</span>
                  </button>
                );
              })}
            </div>

            {/* Guided Prompt Starters */}
            <div>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                💡 Need inspiration? Pick a prompt:
              </span>
              <div style={styles.promptsRow}>
                {GUIDED_PROMPTS.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => applyPrompt(p.text)}
                    style={styles.promptChip}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Writing Form */}
            <div style={styles.form}>
              <div style={{ position: 'relative' }}>
                <textarea
                  value={newEntry}
                  onChange={e => {
                    setNewEntry(e.target.value);
                    if (currentAnalysis) setCurrentAnalysis(null);
                  }}
                  placeholder="What is present for you today? What thoughts, moments, or emotions would benefit from a gentle release?..."
                  style={styles.textarea}
                />
                {/* Word counter */}
                <div style={styles.wordCounter}>
                  {wordCount} words • ~{readTime} min read
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={handleAnalyzeSentiment}
                  disabled={analyzing}
                  style={{
                    ...styles.analyzeBtn,
                    opacity: analyzing ? 0.7 : 1,
                    cursor: analyzing ? 'not-allowed' : 'pointer',
                  }}
                >
                  {analyzing ? '⏳ Analyzing Sentiment...' : '✨ AI Sentiment & Tone Analysis'}
                </button>

                <button
                  type="button"
                  onClick={save}
                  disabled={loading}
                  style={{
                    ...styles.saveButton,
                    background: savedSuccess ? '#10b981' : styles.saveButton.background,
                    opacity: loading ? 0.7 : 1,
                    cursor: loading ? 'not-allowed' : 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {loading ? 'Saving...' : savedSuccess ? '✅ Saved!' : '💾 Save Reflection'}
                </button>
              </div>

              {/* Live AI Analysis Preview */}
              {currentAnalysis && (
                <div style={{
                  ...styles.analysisBox,
                  borderColor: currentAnalysis.badgeColor || '#6366f1',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 24 }}>{currentAnalysis.emoji || '🌿'}</span>
                      <span style={{
                        padding: '4px 12px',
                        borderRadius: 999,
                        background: `${currentAnalysis.badgeColor || '#6366f1'}1a`,
                        color: currentAnalysis.badgeColor || '#6366f1',
                        fontWeight: 700,
                        fontSize: 13,
                      }}>
                        {currentAnalysis.sentiment}
                      </span>
                    </div>
                    <span style={{ fontSize: 13, color: '#64748b', fontWeight: 600 }}>
                      Positivity: {currentAnalysis.positivityScore}%
                    </span>
                  </div>

                  <div style={{ fontSize: 13, color: '#334155' }}>
                    <strong>Tone:</strong> {currentAnalysis.emotionalTone}
                  </div>

                  {currentAnalysis.themes?.length > 0 && (
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {currentAnalysis.themes.map((t, i) => (
                        <span key={i} style={styles.themePill}>#{t}</span>
                      ))}
                    </div>
                  )}

                  <div style={{
                    ...styles.insightQuote,
                    borderLeftColor: currentAnalysis.badgeColor || '#6366f1',
                  }}>
                    💡 <strong>Therapeutic Insight:</strong> {currentAnalysis.supportiveInsight}
                  </div>

                  {currentAnalysis.recommendedAction && (
                    <div style={{ fontSize: 12, color: '#64748b' }}>
                      🎯 <strong>Suggested Micro-Action:</strong> {currentAnalysis.recommendedAction}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* ── RIGHT: Past Reflections with Search & Filter ── */}
          <div style={styles.card} className="responsive-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8 }}>
              <div>
                <h2 style={styles.sectionTitle}>Past Reflections ({entries.length})</h2>
                <p style={styles.sectionSubtitle}>
                  Search, review, and notice your emotional shifts over time.
                </p>
              </div>
            </div>

            {/* Search and Mood Filter Bar */}
            {entries.length > 0 && (
              <div style={styles.filterSection}>
                <input
                  type="text"
                  placeholder="🔍 Search reflections..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  style={styles.searchInput}
                />
                <div style={styles.moodPillsRow}>
                  <button
                    type="button"
                    onClick={() => setFilterMood('ALL')}
                    style={{
                      ...styles.filterPill,
                      background: filterMood === 'ALL' ? '#3b82f6' : 'rgba(255,255,255,0.8)',
                      color: filterMood === 'ALL' ? '#fff' : '#475569',
                    }}
                  >
                    All ({entries.length})
                  </button>
                  {moodOptions.map(m => {
                    const count = entries.filter(e => e.mood === m.value).length;
                    return (
                      <button
                        key={m.value}
                        type="button"
                        onClick={() => setFilterMood(m.value)}
                        style={{
                          ...styles.filterPill,
                          background: filterMood === m.value ? m.accent : 'rgba(255,255,255,0.8)',
                          color: filterMood === m.value ? '#fff' : '#475569',
                        }}
                      >
                        {m.emoji} {m.title} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Entries List */}
            {filteredEntries.length === 0 ? (
              <div style={styles.emptyState}>
                {entries.length === 0
                  ? "Your reflections will gather here. Pick a mood and write your first thought to begin! 🌿"
                  : "No reflections match your search or filter. Try clearing your search!"}
              </div>
            ) : (
              <div style={styles.entriesWrapper}>
                {filteredEntries.map(entry => {
                  const entryAnalysis = entry.analysis;
                  const isExpanded = expandedInsights[entry.id];
                  const moodObj = moodOptions.find(m => m.value === entry.mood);

                  return (
                    <div key={entry.id} style={styles.entryCard}>
                      <div style={styles.entryHeader}>
                        <span style={styles.entryMeta}>
                          {formatDate(entry.date, true)}
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          {entryAnalysis && (
                            <span style={{
                              padding: '2px 8px',
                              borderRadius: 999,
                              background: '#fff',
                              color: entryAnalysis.badgeColor || '#4f46e5',
                              fontSize: 11,
                              fontWeight: 700,
                              boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                            }}>
                              {entryAnalysis.emoji} {entryAnalysis.sentiment}
                            </span>
                          )}
                          <span style={{
                            padding: '2px 8px',
                            borderRadius: 999,
                            background: moodObj?.bg || '#e0e7ff',
                            color: moodObj?.accent || '#4338ca',
                            fontSize: 12,
                            fontWeight: 700,
                          }}>
                            {moodObj?.emoji} {moodObj?.title || 'Steady'}
                          </span>
                          {/* Delete Button */}
                          <button
                            type="button"
                            onClick={() => handleDelete(entry.id, entry.firestoreId)}
                            style={styles.deleteBtn}
                            title="Delete this reflection"
                          >
                            ✕
                          </button>
                        </div>
                      </div>

                      <p style={styles.entryText}>{entry.text}</p>

                      {/* Expandable AI Insight Drawer */}
                      {entryAnalysis && (
                        <div style={{ marginTop: 8, paddingTop: 10, borderTop: '1px solid rgba(148, 163, 184, 0.2)' }}>
                          <button
                            type="button"
                            onClick={() => toggleInsight(entry.id)}
                            style={styles.insightToggle}
                          >
                            {isExpanded ? '▲ Hide AI Insight' : '💡 View AI Insight & Tone'}
                          </button>

                          {isExpanded && (
                            <div style={{
                              marginTop: 8,
                              padding: '12px 16px',
                              borderRadius: 14,
                              background: 'rgba(255, 255, 255, 0.95)',
                              fontSize: 13,
                              color: '#334155',
                              lineHeight: 1.5,
                              borderLeft: `4px solid ${entryAnalysis.badgeColor || '#6366f1'}`,
                              boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
                            }}>
                              <div style={{ fontWeight: 700, color: '#1e1b4b', marginBottom: 4 }}>
                                Tone: {entryAnalysis.emotionalTone} (Positivity: {entryAnalysis.positivityScore}%)
                              </div>
                              <div>{entryAnalysis.supportiveInsight}</div>
                              {entryAnalysis.recommendedAction && (
                                <div style={{ marginTop: 6, color: '#64748b', fontSize: 12 }}>
                                  🎯 <em>Action: {entryAnalysis.recommendedAction}</em>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </section>
      </div>
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────
const styles = {
  page: {
    minHeight: '100vh',
    padding: '48px 24px 96px',
    background: 'linear-gradient(135deg, #eef2ff 0%, #f8fafc 50%, #e0f2fe 100%)',
  },
  content: {
    maxWidth: 1140,
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 32,
  },
  hero: {
    padding: 36,
    borderRadius: 28,
    background: 'rgba(255,255,255,0.85)',
    backdropFilter: 'blur(22px)',
    boxShadow: '0 24px 60px rgba(15, 23, 42, 0.10)',
    border: '1px solid rgba(255, 255, 255, 0.6)',
  },
  heroTitle: {
    margin: 0,
    fontSize: 34,
    fontWeight: 800,
    color: '#1e1b4b',
    letterSpacing: '-0.02em',
  },
  heroSubtitle: {
    margin: '8px 0 0',
    fontSize: 16,
    color: '#475569',
    lineHeight: 1.6,
    maxWidth: 720,
  },
  exportBtn: {
    padding: '10px 18px',
    borderRadius: 999,
    border: '1.5px solid rgba(99, 102, 241, 0.3)',
    background: '#fff',
    color: '#4f46e5',
    fontWeight: 700,
    fontSize: 13,
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(99, 102, 241, 0.08)',
    transition: 'all 0.2s ease',
  },
  layout: {
    display: 'grid',
    gap: 24,
    gridTemplateColumns: 'minmax(0, 0.95fr) minmax(0, 1.05fr)',
    alignItems: 'flex-start',
  },
  card: {
    borderRadius: 24,
    background: 'rgba(255, 255, 255, 0.88)',
    backdropFilter: 'blur(20px)',
    padding: 28,
    boxShadow: '0 16px 40px rgba(15, 23, 42, 0.08)',
    border: '1px solid rgba(255, 255, 255, 0.6)',
    display: 'flex',
    flexDirection: 'column',
    gap: 22,
  },
  sectionTitle: {
    margin: 0,
    fontSize: 22,
    fontWeight: 800,
    color: '#1e1b4b',
  },
  sectionSubtitle: {
    margin: '6px 0 0',
    color: '#64748b',
    fontSize: 14,
  },
  moodGrid: {
    display: 'grid',
    gap: 10,
    gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
  },
  moodButton: {
    borderRadius: 18,
    padding: '14px 10px',
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    alignItems: 'center',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  promptsRow: {
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
    marginTop: 8,
  },
  promptChip: {
    padding: '6px 14px',
    borderRadius: 999,
    border: '1px solid rgba(99, 102, 241, 0.2)',
    background: 'rgba(255, 255, 255, 0.8)',
    color: '#4f46e5',
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  textarea: {
    width: '100%',
    boxSizing: 'border-box',
    borderRadius: 18,
    border: '1.5px solid rgba(148,163,184,0.3)',
    padding: '16px 18px 36px 18px',
    fontSize: 15,
    minHeight: 180,
    lineHeight: 1.6,
    resize: 'vertical',
    outline: 'none',
    background: '#fff',
    fontFamily: 'inherit',
    color: '#1e293b',
  },
  wordCounter: {
    position: 'absolute',
    bottom: 12,
    right: 16,
    fontSize: 12,
    color: '#94a3b8',
    pointerEvents: 'none',
  },
  analyzeBtn: {
    padding: '14px 20px',
    borderRadius: 18,
    border: '1.5px solid rgba(99, 102, 241, 0.3)',
    background: 'rgba(99, 102, 241, 0.08)',
    color: '#4f46e5',
    fontWeight: 700,
    fontSize: 14,
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    transition: 'all 0.2s ease',
  },
  saveButton: {
    flex: 1,
    minWidth: 140,
    border: 'none',
    borderRadius: 18,
    padding: '14px 24px',
    fontSize: 15,
    fontWeight: 700,
    background: 'linear-gradient(110deg,#6366f1 0%,#a855f7 100%)',
    color: '#fff',
    boxShadow: '0 8px 24px rgba(99, 102, 241, 0.3)',
    transition: 'all 0.2s ease',
  },
  analysisBox: {
    padding: 20,
    borderRadius: 20,
    background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(240,249,255,0.95))',
    border: '2px solid',
    boxShadow: '0 12px 30px rgba(99, 102, 241, 0.12)',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  themePill: {
    padding: '3px 10px',
    borderRadius: 999,
    background: 'rgba(99, 102, 241, 0.08)',
    color: '#4f46e5',
    fontSize: 12,
    fontWeight: 600,
  },
  insightQuote: {
    padding: '12px 16px',
    borderRadius: 14,
    background: 'rgba(255, 255, 255, 0.9)',
    borderLeft: '4px solid',
    fontSize: 13,
    color: '#1e293b',
    lineHeight: 1.5,
  },

  // Filters & Search
  filterSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    paddingBottom: 6,
    borderBottom: '1px solid rgba(15, 23, 42, 0.06)',
  },
  searchInput: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '10px 14px',
    borderRadius: 14,
    border: '1px solid rgba(148, 163, 184, 0.3)',
    fontSize: 13,
    outline: 'none',
    background: '#fff',
  },
  moodPillsRow: {
    display: 'flex',
    gap: 6,
    flexWrap: 'wrap',
  },
  filterPill: {
    padding: '4px 12px',
    borderRadius: 999,
    border: '1px solid rgba(15, 23, 42, 0.08)',
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  },

  // Entries List
  entriesWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    maxHeight: 650,
    overflowY: 'auto',
    paddingRight: 4,
  },
  entryCard: {
    borderRadius: 20,
    padding: 20,
    background: 'linear-gradient(135deg, rgba(255,255,255,0.95), rgba(245,248,255,0.95))',
    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
    border: '1px solid rgba(255, 255, 255, 0.7)',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
  },
  entryHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  entryMeta: {
    fontSize: 12,
    fontWeight: 600,
    color: '#64748b',
  },
  deleteBtn: {
    width: 24,
    height: 24,
    borderRadius: '50%',
    border: 'none',
    background: 'rgba(239, 68, 68, 0.1)',
    color: '#ef4444',
    fontSize: 11,
    fontWeight: 700,
    cursor: 'pointer',
    display: 'grid',
    placeItems: 'center',
    transition: 'background 0.2s',
  },
  entryText: {
    fontSize: 15,
    color: '#0f172a',
    lineHeight: 1.6,
    whiteSpace: 'pre-wrap',
    margin: 0,
  },
  insightToggle: {
    background: 'none',
    border: 'none',
    color: '#4f46e5',
    fontSize: 12,
    fontWeight: 700,
    cursor: 'pointer',
    padding: 0,
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  emptyState: {
    borderRadius: 20,
    padding: 32,
    textAlign: 'center',
    background: '#f8fafc',
    border: '1.5px dashed rgba(148,163,184,0.4)',
    color: '#64748b',
    fontSize: 14,
    lineHeight: 1.6,
  },
};
