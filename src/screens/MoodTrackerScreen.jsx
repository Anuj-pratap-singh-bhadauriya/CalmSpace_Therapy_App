import React, { useState, useEffect, useContext, useMemo } from 'react';
import { collection, doc, setDoc, onSnapshot } from 'firebase/firestore';
import { FirebaseContext } from '../context/FirebaseContext';
import { useGamification } from '../context/GamificationContext';

// ── Mood Levels ───────────────────────────────────────────────────────────
const MOODS = [
  { id: 'radiant',  emoji: '🤩', label: 'Radiant',  score: 5, color: '#f59e0b', bg: '#fef3c7', desc: 'Feeling joyful & energized' },
  { id: 'happy',    emoji: '😊', label: 'Good',     score: 4, color: '#10b981', bg: '#d1fae5', desc: 'Peaceful, content & relaxed' },
  { id: 'neutral',  emoji: '😐', label: 'Okay',     score: 3, color: '#3b82f6', bg: '#dbeafe', desc: 'Normal, balanced or indifferent' },
  { id: 'sad',      emoji: '😔', label: 'Down',     score: 2, color: '#8b5cf6', bg: '#ede9fe', desc: 'Sad, tired or unmotivated' },
  { id: 'stressed', emoji: '😣', label: 'Stressed', score: 1, color: '#ef4444', bg: '#fee2e2', desc: 'Anxious, overwhelmed or tense' },
];

const FACTORS = [
  { id: 'work',     label: '💼 Work / Study' },
  { id: 'sleep',    label: '😴 Sleep' },
  { id: 'family',   label: '👨‍👩‍👧 Family' },
  { id: 'health',   label: '🥗 Health' },
  { id: 'friends',  label: '🤝 Friends' },
  { id: 'exercise', label: '🏃 Exercise' },
  { id: 'hobbies',  label: '🎨 Hobbies' },
  { id: 'weather',  label: '⛅ Weather' },
];

function getTodayStr() {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function MoodTrackerScreen() {
  const { user, db } = useContext(FirebaseContext);
  const { trackAction } = useGamification();

  // Calendar navigation state
  const todayDate = new Date();
  const [currentYear, setCurrentYear] = useState(todayDate.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(todayDate.getMonth()); // 0-11
  const [selectedDate, setSelectedDate] = useState(getTodayStr());

  // Mood logs dictionary: { 'YYYY-MM-DD': { moodId, factors: [], note, timestamp } }
  const [logs, setLogs] = useState(() => {
    try {
      const saved = localStorage.getItem('calmspace_mood_logs');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Current form inputs for selectedDate
  const currentLog = logs[selectedDate] || null;
  const [activeMoodId, setActiveMoodId] = useState(currentLog?.moodId || 'happy');
  const [activeFactors, setActiveFactors] = useState(currentLog?.factors || []);
  const [activeNote, setActiveNote] = useState(currentLog?.note || '');
  const [savedAlert, setSavedAlert] = useState(false);

  // When selectedDate changes, populate form
  useEffect(() => {
    const entry = logs[selectedDate];
    if (entry) {
      setActiveMoodId(entry.moodId);
      setActiveFactors(entry.factors || []);
      setActiveNote(entry.note || '');
    } else {
      setActiveMoodId('happy');
      setActiveFactors([]);
      setActiveNote('');
    }
    setSavedAlert(false);
  }, [selectedDate, logs]);

  // Sync with Firestore if logged in
  useEffect(() => {
    if (!user || !db || user.isAnonymous) return;
    try {
      const moodsCol = collection(db, 'users', user.uid, 'moods');
      const unsubscribe = onSnapshot(moodsCol, (snap) => {
        const remoteLogs = {};
        snap.forEach((docSnap) => {
          remoteLogs[docSnap.id] = docSnap.data();
        });
        if (Object.keys(remoteLogs).length > 0) {
          setLogs(prev => {
            const merged = { ...prev, ...remoteLogs };
            localStorage.setItem('calmspace_mood_logs', JSON.stringify(merged));
            return merged;
          });
        }
      });
      return () => unsubscribe();
    } catch (e) {
      console.warn('Firestore mood sync error', e);
    }
  }, [user, db]);

  // Save / Log Mood
  const handleSave = async (e) => {
    e?.preventDefault();
    const newEntry = {
      date: selectedDate,
      moodId: activeMoodId,
      factors: activeFactors,
      note: activeNote.trim(),
      updatedAt: new Date().toISOString(),
    };

    const updated = { ...logs, [selectedDate]: newEntry };
    setLogs(updated);
    try {
      localStorage.setItem('calmspace_mood_logs', JSON.stringify(updated));
    } catch (err) {
      console.warn('LocalStorage error', err);
    }

    // Save to Firestore in background without blocking UI
    if (user && db && !user.isAnonymous) {
      try {
        const docRef = doc(db, 'users', user.uid, 'moods', selectedDate);
        setDoc(docRef, newEntry, { merge: true }).catch(err => console.warn('Firestore save error', err));
      } catch (err) {
        console.warn('Firestore save error', err);
      }
    }

    setSavedAlert(true);
    setTimeout(() => setSavedAlert(false), 2500);
    trackAction('MOOD_LOGGED');
  };

  const toggleFactor = (fId) => {
    setActiveFactors(prev =>
      prev.includes(fId) ? prev.filter(x => x !== fId) : [...prev, fId]
    );
  };

  // ── Calendar Calculations ───────────────────────────────────────────────
  const calendarCells = useMemo(() => {
    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay(); // 0 is Sun
    // Adjust so week starts on Mon (0: Mon, ..., 6: Sun)
    const startOffset = (firstDayIndex === 0 ? 7 : firstDayIndex) - 1;
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    const cells = [];
    // Padding before 1st of month
    for (let i = 0; i < startOffset; i++) {
      cells.push({ empty: true, key: `empty-${i}` });
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const monthStr = String(currentMonth + 1).padStart(2, '0');
      const dayStr = String(day).padStart(2, '0');
      const dateKey = `${currentYear}-${monthStr}-${dayStr}`;
      const log = logs[dateKey];
      const moodDef = log ? MOODS.find(m => m.id === log.moodId) : null;
      cells.push({
        empty: false,
        day,
        dateKey,
        isToday: dateKey === getTodayStr(),
        isSelected: dateKey === selectedDate,
        log,
        moodDef,
        key: dateKey,
      });
    }
    return cells;
  }, [currentYear, currentMonth, logs, selectedDate]);

  // ── Analytics / Streak Calculations ─────────────────────────────────────
  const stats = useMemo(() => {
    const allDates = Object.keys(logs).sort();
    const totalLogged = allDates.length;

    // Filter logs for currently selected month
    const curMonthPrefix = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`;
    const thisMonthLogs = Object.entries(logs).filter(([k]) => k.startsWith(curMonthPrefix));

    let scoreSum = 0;
    const moodCounts = { radiant: 0, happy: 0, neutral: 0, sad: 0, stressed: 0 };

    thisMonthLogs.forEach(([, item]) => {
      const m = MOODS.find(x => x.id === item.moodId);
      if (m) {
        scoreSum += m.score;
        moodCounts[m.id] = (moodCounts[m.id] || 0) + 1;
      }
    });

    const monthAverage = thisMonthLogs.length ? (scoreSum / thisMonthLogs.length).toFixed(1) : '—';

    // Calculate current streak
    let streak = 0;
    const checkDate = new Date();
    while (true) {
      const y = checkDate.getFullYear();
      const m = String(checkDate.getMonth() + 1).padStart(2, '0');
      const d = String(checkDate.getDate()).padStart(2, '0');
      const key = `${y}-${m}-${d}`;
      if (logs[key]) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        // If today is not logged yet, check if yesterday was logged to preserve streak
        if (streak === 0 && key === getTodayStr()) {
          checkDate.setDate(checkDate.getDate() - 1);
          const yKey = `${checkDate.getFullYear()}-${String(checkDate.getMonth() + 1).padStart(2, '0')}-${String(checkDate.getDate()).padStart(2, '0')}`;
          if (logs[yKey]) {
            streak++;
            checkDate.setDate(checkDate.getDate() - 1);
            continue;
          }
        }
        break;
      }
    }

    return {
      totalLogged,
      thisMonthCount: thisMonthLogs.length,
      monthAverage,
      streak,
      moodCounts,
    };
  }, [logs, currentYear, currentMonth]);

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(y => y - 1);
    } else {
      setCurrentMonth(m => m - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(y => y + 1);
    } else {
      setCurrentMonth(m => m + 1);
    }
  };

  const jumpToToday = () => {
    const now = new Date();
    setCurrentYear(now.getFullYear());
    setCurrentMonth(now.getMonth());
    setSelectedDate(getTodayStr());
  };

  return (
    <div style={styles.page} className="responsive-page">
      <div style={styles.content}>

        {/* ── Header ── */}
        <div style={styles.header}>
          <h1 style={styles.title}>📊 Mood Tracker & Calendar</h1>
          <p style={styles.subtitle}>
            Track your emotional patterns, discover what energizes you, and build mindful self-awareness.
          </p>
        </div>

        {/* ── Top Metric Cards ── */}
        <div style={styles.statsGrid} className="responsive-stats-grid">
          <div style={styles.statCard} className="responsive-card">
            <span style={{ fontSize: 28 }}>🔥</span>
            <div>
              <div style={styles.statVal}>{stats.streak} {stats.streak === 1 ? 'Day' : 'Days'}</div>
              <div style={styles.statLabel}>Current Streak</div>
            </div>
          </div>
          <div style={styles.statCard} className="responsive-card">
            <span style={{ fontSize: 28 }}>📅</span>
            <div>
              <div style={styles.statVal}>{stats.thisMonthCount} Days</div>
              <div style={styles.statLabel}>Checked in this Month</div>
            </div>
          </div>
          <div style={styles.statCard} className="responsive-card">
            <span style={{ fontSize: 28 }}>⭐</span>
            <div>
              <div style={styles.statVal}>{stats.monthAverage} / 5.0</div>
              <div style={styles.statLabel}>Avg Monthly Wellness</div>
            </div>
          </div>
        </div>

        {/* ── Main Two-Column Layout (Calendar & Check-in Form) ── */}
        <div style={styles.mainGrid} className="responsive-grid-two">

          {/* ── LEFT: Interactive Calendar ── */}
          <div style={styles.card} className="responsive-card">
            <div style={styles.calendarHeader}>
              <div>
                <h2 style={styles.cardTitle}>
                  {MONTH_NAMES[currentMonth]} {currentYear}
                </h2>
                <span style={styles.cardSub}>Click any day to view or record your mood</span>
              </div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <button onClick={jumpToToday} style={styles.todayBtn}>Today</button>
                <button onClick={prevMonth} style={styles.navBtn} title="Previous Month">‹</button>
                <button onClick={nextMonth} style={styles.navBtn} title="Next Month">›</button>
              </div>
            </div>

            {/* Days of week */}
            <div style={styles.weekHeader}>
              {WEEK_DAYS.map(w => (
                <div key={w} style={styles.weekDay}>{w}</div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div style={styles.calendarGrid}>
              {calendarCells.map(cell => {
                if (cell.empty) {
                  return <div key={cell.key} style={styles.emptyCell} />;
                }
                const isSelected = cell.isSelected;
                const moodDef = cell.moodDef;
                return (
                  <button
                    key={cell.key}
                    onClick={() => setSelectedDate(cell.dateKey)}
                    style={{
                      ...styles.dayCell,
                      borderColor: isSelected ? '#3b82f6' : cell.isToday ? 'rgba(59, 130, 246, 0.4)' : 'transparent',
                      background: isSelected
                        ? 'rgba(59, 130, 246, 0.12)'
                        : moodDef
                        ? moodDef.bg
                        : cell.isToday
                        ? 'rgba(255, 255, 255, 0.95)'
                        : 'rgba(255, 255, 255, 0.7)',
                    }}
                  >
                    <span style={{
                      ...styles.dayNumber,
                      fontWeight: cell.isToday || isSelected ? 700 : 500,
                      color: isSelected ? '#2563eb' : '#1f2937',
                    }}>
                      {cell.day}
                    </span>
                    {moodDef ? (
                      <span style={styles.cellEmoji} title={`${moodDef.label} - ${cell.log?.note || ''}`}>
                        {moodDef.emoji}
                      </span>
                    ) : (
                      <span style={styles.cellDotPlaceholder} />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Mood Legend */}
            <div style={styles.legend}>
              {MOODS.map(m => (
                <div key={m.id} style={styles.legendItem}>
                  <span>{m.emoji}</span>
                  <span>{m.label} ({stats.moodCounts[m.id] || 0})</span>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Mood Check-in Form / Inspector ── */}
          <div style={styles.card} className="responsive-card">
            <div style={styles.formHeader}>
              <div>
                <span style={styles.dateBadge}>
                  {selectedDate === getTodayStr() ? '🌟 Today' : '📅 Selected Date'}
                </span>
                <h3 style={{ margin: '6px 0 0', fontSize: 20, color: '#0f172a' }}>
                  {new Date(selectedDate + 'T00:00:00').toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </h3>
              </div>
              {currentLog && (
                <span style={{ fontSize: 13, color: '#10b981', fontWeight: 600 }}>
                  ✓ Recorded
                </span>
              )}
            </div>

            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              
              {/* Mood Selector */}
              <div>
                <label style={styles.sectionLabel}>How are you feeling?</label>
                <div style={styles.moodChoices} className="responsive-mood-grid">
                  {MOODS.map(m => {
                    const isSelected = activeMoodId === m.id;
                    return (
                      <button
                        type="button"
                        key={m.id}
                        onClick={() => setActiveMoodId(m.id)}
                        style={{
                          ...styles.moodChoiceBtn,
                          background: isSelected ? m.bg : 'rgba(255, 255, 255, 0.7)',
                          borderColor: isSelected ? m.color : 'rgba(15, 23, 42, 0.08)',
                          transform: isSelected ? 'scale(1.04)' : 'none',
                          boxShadow: isSelected ? `0 6px 18px ${m.color}33` : 'none',
                        }}
                      >
                        <span style={{ fontSize: 26 }}>{m.emoji}</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: '#1f2937' }}>{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Influencing Factors */}
              <div>
                <label style={styles.sectionLabel}>What contributed to this mood?</label>
                <div style={styles.factorsWrap}>
                  {FACTORS.map(f => {
                    const isChecked = activeFactors.includes(f.id);
                    return (
                      <button
                        type="button"
                        key={f.id}
                        onClick={() => toggleFactor(f.id)}
                        style={{
                          ...styles.factorChip,
                          background: isChecked ? '#3b82f6' : 'rgba(255, 255, 255, 0.8)',
                          color: isChecked ? '#fff' : '#334155',
                          borderColor: isChecked ? '#3b82f6' : 'rgba(15, 23, 42, 0.1)',
                        }}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Reflection Note */}
              <div>
                <label style={styles.sectionLabel}>Daily reflection / journal note</label>
                <textarea
                  style={styles.noteInput}
                  rows={4}
                  placeholder="A few thoughts on what happened today or how your body feels..."
                  value={activeNote}
                  onChange={(e) => setActiveNote(e.target.value)}
                />
              </div>

              {/* Alert */}
              {savedAlert && (
                <div style={styles.successBanner}>
                  🎉 Mood logged successfully for {selectedDate}!
                </div>
              )}

              {/* Save Button */}
              <button type="submit" style={styles.saveBtn}>
                💾 Save Mood Check-in
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────
const styles = {
  page: {
    minHeight: '100vh',
    padding: '36px 24px 96px',
    background: 'linear-gradient(135deg, #eef2ff 0%, #f8fafc 50%, #e0f2fe 100%)',
  },
  content: {
    maxWidth: 1120,
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 28,
  },
  header: {
    textAlign: 'center',
    maxWidth: 680,
    margin: '0 auto',
  },
  title: {
    margin: 0,
    fontSize: 32,
    fontWeight: 800,
    color: '#0f172a',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    margin: '8px 0 0',
    color: '#64748b',
    fontSize: 15,
    lineHeight: 1.5,
  },

  // Stats cards
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: 16,
  },
  statCard: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: '20px 24px',
    borderRadius: 20,
    background: 'rgba(255, 255, 255, 0.82)',
    backdropFilter: 'blur(16px)',
    boxShadow: '0 8px 24px rgba(15, 23, 42, 0.06)',
    border: '1px solid rgba(255, 255, 255, 0.5)',
  },
  statVal: {
    fontSize: 22,
    fontWeight: 800,
    color: '#0f172a',
  },
  statLabel: {
    fontSize: 13,
    color: '#64748b',
    fontWeight: 500,
    marginTop: 2,
  },

  // Main layout
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '1.15fr 0.85fr',
    gap: 24,
    alignItems: 'start',
  },
  card: {
    borderRadius: 24,
    background: 'rgba(255, 255, 255, 0.85)',
    backdropFilter: 'blur(20px)',
    padding: 28,
    boxShadow: '0 16px 40px rgba(15, 23, 42, 0.08)',
    border: '1px solid rgba(255, 255, 255, 0.6)',
  },
  cardTitle: {
    margin: 0,
    fontSize: 22,
    fontWeight: 800,
    color: '#0f172a',
  },
  cardSub: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 2,
    display: 'block',
  },

  // Calendar
  calendarHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    flexWrap: 'wrap',
    gap: 12,
  },
  todayBtn: {
    padding: '6px 14px',
    borderRadius: 999,
    border: '1px solid rgba(59, 130, 246, 0.3)',
    background: 'rgba(59, 130, 246, 0.08)',
    color: '#2563eb',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
  },
  navBtn: {
    width: 34,
    height: 34,
    borderRadius: '50%',
    border: '1px solid rgba(15, 23, 42, 0.1)',
    background: '#fff',
    fontSize: 18,
    cursor: 'pointer',
    display: 'grid',
    placeItems: 'center',
    color: '#334155',
  },
  weekHeader: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: 6,
    marginBottom: 8,
    textAlign: 'center',
  },
  weekDay: {
    fontSize: 12,
    fontWeight: 700,
    color: '#94a3b8',
    textTransform: 'uppercase',
  },
  calendarGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: 6,
  },
  emptyCell: {
    minHeight: 52,
    borderRadius: 14,
  },
  dayCell: {
    minHeight: 52,
    borderRadius: 14,
    border: '2px solid transparent',
    padding: '6px 4px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  dayNumber: {
    fontSize: 13,
  },
  cellEmoji: {
    fontSize: 16,
    lineHeight: 1,
  },
  cellDotPlaceholder: {
    width: 4,
    height: 4,
    borderRadius: '50%',
    background: 'transparent',
  },
  legend: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 20,
    paddingTop: 16,
    borderTop: '1px solid rgba(15, 23, 42, 0.06)',
    fontSize: 12,
    color: '#64748b',
    justifyContent: 'center',
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },

  // Form & Inspector
  formHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
    paddingBottom: 16,
    borderBottom: '1px solid rgba(15, 23, 42, 0.06)',
  },
  dateBadge: {
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    fontWeight: 700,
    color: '#3b82f6',
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: 700,
    color: '#334155',
    marginBottom: 10,
    display: 'block',
  },
  moodChoices: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: 8,
  },
  moodChoiceBtn: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
    padding: '12px 6px',
    borderRadius: 16,
    border: '2px solid',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  factorsWrap: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 8,
  },
  factorChip: {
    padding: '6px 14px',
    borderRadius: 999,
    border: '1px solid',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.15s ease',
  },
  noteInput: {
    width: '100%',
    boxSizing: 'border-box',
    borderRadius: 14,
    border: '1.5px solid rgba(15, 23, 42, 0.12)',
    padding: '12px 14px',
    fontSize: 14,
    fontFamily: 'inherit',
    outline: 'none',
    background: '#fff',
    resize: 'vertical',
  },
  successBanner: {
    padding: '10px 14px',
    borderRadius: 12,
    background: '#dcfce7',
    color: '#15803d',
    fontSize: 13,
    fontWeight: 600,
    textAlign: 'center',
  },
  saveBtn: {
    padding: '14px 20px',
    borderRadius: 999,
    border: 'none',
    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    color: '#fff',
    fontSize: 15,
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 8px 24px rgba(59, 130, 246, 0.3)',
    transition: 'transform 0.15s ease, box-shadow 0.15s ease',
  },
};
