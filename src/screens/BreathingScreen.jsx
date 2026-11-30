import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useGamification } from '../context/GamificationContext';

// ── Breathing patterns ────────────────────────────────────────────────────
const PATTERNS = [
  {
    id: 'box',
    name: 'Box Breathing',
    emoji: '📦',
    desc: 'Focus & calm — used by Navy SEALs',
    color: '#6366f1',
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    phases: [
      { label: 'Inhale',  duration: 4, scale: 1.45 },
      { label: 'Hold',    duration: 4, scale: 1.45 },
      { label: 'Exhale',  duration: 4, scale: 0.6  },
      { label: 'Hold',    duration: 4, scale: 0.6  },
    ],
  },
  {
    id: '478',
    name: '4-7-8 Breathing',
    emoji: '😴',
    desc: 'Sleep & anxiety relief',
    color: '#0ea5e9',
    gradient: 'linear-gradient(135deg, #0ea5e9, #6366f1)',
    phases: [
      { label: 'Inhale', duration: 4, scale: 1.45 },
      { label: 'Hold',   duration: 7, scale: 1.45 },
      { label: 'Exhale', duration: 8, scale: 0.6  },
    ],
  },
  {
    id: 'calm',
    name: 'Calm Breathing',
    emoji: '🌊',
    desc: 'Reduce stress quickly',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #10b981, #0ea5e9)',
    phases: [
      { label: 'Inhale', duration: 5, scale: 1.45 },
      { label: 'Exhale', duration: 5, scale: 0.6  },
    ],
  },
  {
    id: 'energize',
    name: 'Energizing Breath',
    emoji: '⚡',
    desc: 'Boost energy & alertness',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    phases: [
      { label: 'Inhale', duration: 3, scale: 1.45 },
      { label: 'Exhale', duration: 2, scale: 0.6  },
    ],
  },
];

const DURATIONS = [
  { label: '2 min',  value: 120 },
  { label: '5 min',  value: 300 },
  { label: '10 min', value: 600 },
  { label: '20 min', value: 1200 },
];

// ── Helpers ───────────────────────────────────────────────────────────────
function fmt(secs) {
  const m = String(Math.floor(secs / 60)).padStart(2, '0');
  const s = String(secs % 60).padStart(2, '0');
  return `${m}:${s}`;
}

// ── Main Component ────────────────────────────────────────────────────────
export default function BreathingScreen() {
  const { trackAction } = useGamification();
  const [pattern,       setPattern]       = useState(PATTERNS[0]);
  const [totalDuration, setTotalDuration] = useState(300);  // seconds
  const [running,       setRunning]       = useState(false);
  const [finished,      setFinished]      = useState(false);
  const [timeLeft,      setTimeLeft]      = useState(300);
  const [phaseIdx,      setPhaseIdx]      = useState(0);
  const [phaseLeft,     setPhaseLeft]     = useState(PATTERNS[0].phases[0].duration);
  const [cycles,        setCycles]        = useState(0);

  // References to keep state in sync without nested updater race conditions
  const phaseIdxRef = useRef(0);
  const patternRef = useRef(pattern);
  patternRef.current = pattern;

  // Computed phase
  const phase = pattern.phases[phaseIdx] || pattern.phases[0];

  // Tick ref
  const tickRef = useRef(null);

  // ── Reset ──
  const reset = useCallback(() => {
    clearInterval(tickRef.current);
    phaseIdxRef.current = 0;
    setRunning(false);
    setFinished(false);
    setTimeLeft(totalDuration);
    setPhaseIdx(0);
    setPhaseLeft(pattern.phases[0].duration);
    setCycles(0);
  }, [totalDuration, pattern]);

  // Reset whenever pattern or duration changes
  useEffect(() => { reset(); }, [pattern, totalDuration]);

  // ── Tick logic ──
  useEffect(() => {
    if (!running) { clearInterval(tickRef.current); return; }

    tickRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(tickRef.current);
          setRunning(false);
          setFinished(true);
          trackAction('BREATHE_COMPLETE', { patternId: patternRef.current.id });
          return 0;
        }
        return t - 1;
      });

      setPhaseLeft(pl => {
        if (pl <= 1) {
          const phases = patternRef.current.phases;
          const nextIdx = (phaseIdxRef.current + 1) % phases.length;
          phaseIdxRef.current = nextIdx;
          setPhaseIdx(nextIdx);
          if (nextIdx === 0) {
            setCycles(c => c + 1);
          }
          return phases[nextIdx].duration;
        }
        return pl - 1;
      });
    }, 1000);

    return () => clearInterval(tickRef.current);
  }, [running, trackAction]);

  // ── Start / Pause ──
  const toggle = () => {
    if (finished) { reset(); return; }
    if (!running && phaseLeft === 0) {
      phaseIdxRef.current = 0;
      setPhaseIdx(0);
      setPhaseLeft(pattern.phases[0].duration);
    }
    setRunning(r => !r);
  };

  // Animation scale for the circle
  const circleScale = running || finished ? phase.scale : 1;
  const animDuration = running ? `${phase.duration}s` : '0s';

  const progress = ((totalDuration - timeLeft) / totalDuration) * 100;

  return (
    <div style={S.page} className="responsive-page">
      <div style={S.content}>

        {/* ── Header ── */}
        <div style={S.header}>
          <h1 style={S.title}>🫁 Breathing Timer</h1>
          <p style={S.subtitle}>Slow your breath, calm your mind</p>
        </div>

        {/* ── Pattern Selector ── */}
        <div style={S.patternGrid}>
          {PATTERNS.map(p => (
            <button
              key={p.id}
              onClick={() => setPattern(p)}
              style={{
                ...S.patternCard,
                background: pattern.id === p.id ? p.gradient : 'rgba(255,255,255,0.75)',
                color:      pattern.id === p.id ? '#fff'      : '#1f2937',
                boxShadow:  pattern.id === p.id
                  ? `0 12px 32px ${p.color}44`
                  : '0 4px 16px rgba(15,23,42,0.08)',
                transform: pattern.id === p.id ? 'translateY(-3px)' : 'none',
              }}
            >
              <span style={{ fontSize: 28 }}>{p.emoji}</span>
              <span style={{ fontWeight: 700, fontSize: 14 }}>{p.name}</span>
              <span style={{ fontSize: 11, opacity: 0.85 }}>{p.desc}</span>
            </button>
          ))}
        </div>

        {/* ── Duration Selector ── */}
        <div style={S.durationRow}>
          {DURATIONS.map(d => (
            <button
              key={d.value}
              onClick={() => setTotalDuration(d.value)}
              style={{
                ...S.durationBtn,
                background: totalDuration === d.value
                  ? pattern.gradient
                  : 'rgba(255,255,255,0.7)',
                color:  totalDuration === d.value ? '#fff' : '#1f2937',
                fontWeight: 600,
              }}
            >
              {d.label}
            </button>
          ))}
        </div>

        {/* ── Main Circle + Timer ── */}
        <div style={S.circleWrapper}>

          {/* Progress ring */}
          <svg style={S.ring} viewBox="0 0 220 220">
            <circle cx="110" cy="110" r="100" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="8" />
            <circle
              cx="110" cy="110" r="100"
              fill="none"
              stroke={pattern.color}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 100}`}
              strokeDashoffset={`${2 * Math.PI * 100 * (1 - progress / 100)}`}
              transform="rotate(-90 110 110)"
              style={{ transition: 'stroke-dashoffset 1s linear' }}
            />
          </svg>

          {/* Breathing circle */}
          <div
            style={{
              ...S.breathCircle,
              background: pattern.gradient,
              transform: `scale(${circleScale})`,
              transition: running
                ? `transform ${phase.duration}s ease-in-out`
                : 'transform 0.4s ease',
              boxShadow: `0 0 60px ${pattern.color}66`,
            }}
          >
            {/* Phase label & countdown */}
            <span style={S.phaseLabel}>
              {finished ? '🎉' : phase.label}
            </span>
            <span style={S.phaseCount}>
              {finished ? 'Done!' : running ? phaseLeft : ''}
            </span>
          </div>
        </div>

        {/* ── Time left & cycles ── */}
        <div style={S.statsRow}>
          <div style={S.statBox}>
            <span style={S.statVal}>{fmt(timeLeft)}</span>
            <span style={S.statLabel}>Time Left</span>
          </div>
          <div style={S.statBox}>
            <span style={S.statVal}>{cycles}</span>
            <span style={S.statLabel}>Cycles</span>
          </div>
        </div>

        {/* ── Phase guide ── */}
        <div style={S.phaseGuide}>
          {pattern.phases.map((ph, i) => (
            <div key={i} style={{
              ...S.phaseStep,
              background: i === phaseIdx && running
                ? pattern.gradient
                : 'rgba(255,255,255,0.7)',
              color: i === phaseIdx && running ? '#fff' : '#374151',
            }}>
              <span style={{ fontWeight: 700 }}>{ph.label}</span>
              <span style={{ fontSize: 12, opacity: 0.85 }}>{ph.duration}s</span>
            </div>
          ))}
        </div>

        {/* ── Controls ── */}
        <div style={S.controls}>
          <button
            onClick={toggle}
            style={{
              ...S.mainBtn,
              background: finished ? '#10b981' : running ? '#ef4444' : pattern.gradient,
            }}
          >
            {finished ? '🔄 Again' : running ? '⏸ Pause' : '▶ Start'}
          </button>
          <button onClick={reset} style={S.resetBtn}>↺ Reset</button>
        </div>

        {/* ── Tip ── */}
        <div style={S.tip}>
          💡 <strong>Tip:</strong> Find a comfortable position, close your eyes, and follow the circle.
        </div>

      </div>
    </div>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────
const S = {
  page: {
    minHeight: '100vh',
    padding: '32px 24px 96px',
    background: 'linear-gradient(135deg, #eef2ff 0%, #f8fafc 50%, #e0f2fe 100%)',
  },
  content: {
    maxWidth: 680,
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
    alignItems: 'center',
  },
  header: { textAlign: 'center' },
  title: { margin: 0, fontSize: 28, fontWeight: 800, color: '#0f172a' },
  subtitle: { margin: '6px 0 0', color: '#64748b', fontSize: 15 },

  patternGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: 12,
    width: '100%',
  },
  patternCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
    padding: '16px 12px',
    borderRadius: 20,
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.25s ease',
    backdropFilter: 'blur(12px)',
  },

  durationRow: {
    display: 'flex',
    gap: 10,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  durationBtn: {
    padding: '8px 20px',
    borderRadius: 999,
    border: 'none',
    cursor: 'pointer',
    fontSize: 14,
    transition: 'all 0.2s ease',
    backdropFilter: 'blur(8px)',
  },

  circleWrapper: {
    position: 'relative',
    width: 220,
    height: 220,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
  },
  breathCircle: {
    width: 120,
    height: 120,
    borderRadius: '50%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    zIndex: 1,
  },
  phaseLabel: {
    color: '#fff',
    fontWeight: 700,
    fontSize: 15,
    letterSpacing: '0.03em',
  },
  phaseCount: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 24,
    fontWeight: 800,
    lineHeight: 1,
  },

  statsRow: {
    display: 'flex',
    gap: 24,
    justifyContent: 'center',
  },
  statBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
    padding: '12px 24px',
    background: 'rgba(255,255,255,0.75)',
    borderRadius: 16,
    backdropFilter: 'blur(12px)',
    boxShadow: '0 4px 16px rgba(15,23,42,0.08)',
  },
  statVal:   { fontSize: 26, fontWeight: 800, color: '#0f172a' },
  statLabel: { fontSize: 12, color: '#64748b', fontWeight: 600 },

  phaseGuide: {
    display: 'flex',
    gap: 10,
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '100%',
  },
  phaseStep: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
    padding: '10px 20px',
    borderRadius: 14,
    fontSize: 13,
    backdropFilter: 'blur(8px)',
    transition: 'all 0.4s ease',
  },

  controls: {
    display: 'flex',
    gap: 12,
    alignItems: 'center',
  },
  mainBtn: {
    padding: '14px 44px',
    borderRadius: 999,
    border: 'none',
    color: '#fff',
    fontSize: 17,
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 12px 32px rgba(99,102,241,0.3)',
    transition: 'all 0.2s ease',
    letterSpacing: '0.02em',
  },
  resetBtn: {
    padding: '14px 24px',
    borderRadius: 999,
    border: 'none',
    background: 'rgba(255,255,255,0.75)',
    color: '#374151',
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    backdropFilter: 'blur(8px)',
    boxShadow: '0 4px 16px rgba(15,23,42,0.08)',
    transition: 'all 0.2s ease',
  },
  tip: {
    background: 'rgba(255,255,255,0.7)',
    backdropFilter: 'blur(12px)',
    borderRadius: 16,
    padding: '14px 20px',
    fontSize: 13,
    color: '#475569',
    textAlign: 'center',
    width: '100%',
    boxSizing: 'border-box',
  },
};
