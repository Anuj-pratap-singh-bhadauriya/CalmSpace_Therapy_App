import React, { useState, useEffect, useRef } from 'react';
import {
  SOUND_TRACKS,
  playSoundscape,
  stopSoundscape,
  setSoundscapeVolume
} from '../utils/soundscapes';
import { useGamification } from '../context/GamificationContext';

const CATEGORIES = ['All', 'Water', 'Nature', 'Meditation', 'Sleep & Focus'];

export default function SoundscapePlayer() {
  const { trackAction } = useGamification();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSound, setActiveSound] = useState('rain');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [timerMinutes, setTimerMinutes] = useState(null); // null = infinite
  const [secondsRemaining, setSecondsRemaining] = useState(null);

  const timerRef = useRef(null);

  // Handle countdown timer
  useEffect(() => {
    if (timerMinutes && playing) {
      setSecondsRemaining(timerMinutes * 60);
    } else if (!playing) {
      setSecondsRemaining(null);
    }
  }, [timerMinutes, playing]);

  useEffect(() => {
    if (secondsRemaining === null || !playing) return;

    if (secondsRemaining <= 0) {
      handleStop();
      return;
    }

    timerRef.current = setInterval(() => {
      setSecondsRemaining(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [secondsRemaining, playing]);

  const handleSelectSound = (soundId) => {
    setActiveSound(soundId);
    playSoundscape(soundId, volume);
    setPlaying(true);
    trackAction('SOUND_PLAYED', { soundId });
  };

  const handleTogglePlay = () => {
    if (playing) {
      handleStop();
    } else {
      playSoundscape(activeSound, volume);
      setPlaying(true);
      trackAction('SOUND_PLAYED', { soundId: activeSound });
    }
  };

  const handleStop = () => {
    stopSoundscape();
    setPlaying(false);
    setSecondsRemaining(null);
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    setSoundscapeVolume(val);
  };

  const formatTime = (secs) => {
    if (!secs) return '';
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const currentTrackObj = SOUND_TRACKS.find(t => t.id === activeSound) || SOUND_TRACKS[0];
  const displayedTracks = selectedCategory === 'All'
    ? SOUND_TRACKS
    : SOUND_TRACKS.filter(t => t.category === selectedCategory);

  return (
    <>
      {/* ── Floating Launcher Pill ── */}
      <aside
        style={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 9999,
        }}
      >
        <button
          type="button"
          onClick={() => setIsOpen(prev => !prev)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 18px',
            borderRadius: 999,
            border: playing ? '2px solid #6366f1' : '1px solid rgba(148, 163, 184, 0.25)',
            background: playing
              ? 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)'
              : 'rgba(255, 255, 255, 0.95)',
            color: playing ? '#fff' : '#1e293b',
            boxShadow: playing
              ? '0 12px 30px rgba(99, 102, 241, 0.45)'
              : '0 8px 24px rgba(15, 23, 42, 0.12)',
            backdropFilter: 'blur(16px)',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: 14,
            transition: 'all 0.25s ease',
            outline: 'none',
          }}
          title="Ambient Soundscapes & Relaxing Nature Sounds"
        >
          <span style={{ fontSize: 18, animation: playing ? 'pulse 2s infinite' : 'none' }}>
            {playing ? currentTrackObj.emoji : '🎧'}
          </span>
          <span style={{ maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {playing ? currentTrackObj.name : 'Relaxing Sounds (16)'}
          </span>
          {playing && (
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#10b981',
                boxShadow: '0 0 8px #10b981',
                flexShrink: 0,
              }}
            />
          )}
        </button>
      </aside>

      {/* ── Glassmorphism Player Modal ── */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'flex-end',
            padding: 20,
            pointerEvents: 'none',
          }}
        >
          {/* Backdrop click closer */}
          <div
            onClick={() => setIsOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.35)',
              backdropFilter: 'blur(4px)',
              pointerEvents: 'auto',
            }}
          />

          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 440,
              maxHeight: '92vh',
              overflowY: 'auto',
              background: '#ffffff',
              borderRadius: 24,
              padding: '22px 20px',
              boxShadow: '0 25px 60px rgba(15, 23, 42, 0.3)',
              border: '1px solid rgba(99, 102, 241, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              pointerEvents: 'auto',
              animation: 'slideUp 0.25s ease-out',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 20 }}>🌿</span>
                  <h3 style={{ margin: 0, fontSize: 18, color: '#1e1b4b', fontWeight: 700 }}>
                    16 Ambient Soundscapes
                  </h3>
                </div>
                <p style={{ margin: '4px 0 0', fontSize: 12, color: '#64748b' }}>
                  Procedural audio synthesis for breathing, deep focus & sleep.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                style={{
                  border: 'none',
                  background: '#f1f5f9',
                  borderRadius: '50%',
                  width: 32,
                  height: 32,
                  fontSize: 16,
                  cursor: 'pointer',
                  color: '#64748b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                ✕
              </button>
            </div>

            {/* Currently Playing Hero Card (if playing) */}
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 16,
                background: playing
                  ? 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)'
                  : '#f8fafc',
                border: playing ? '1.5px solid #6366f1' : '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 26 }}>{currentTrackObj.emoji}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>
                    {currentTrackObj.name}
                  </div>
                  <div style={{ fontSize: 11, color: playing ? '#4f46e5' : '#64748b', fontWeight: playing ? 600 : 400 }}>
                    {playing ? 'Active Soundscape • Real-time synthesis' : 'Selected (Click play below)'}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleTogglePlay}
                style={{
                  padding: '8px 14px',
                  borderRadius: 12,
                  border: 'none',
                  background: playing ? '#ef4444' : '#4f46e5',
                  color: '#fff',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(99, 102, 241, 0.25)',
                }}
              >
                {playing ? '⏸ Pause' : '▶ Play'}
              </button>
            </div>

            {/* Category Filter Tabs */}
            <div
              style={{
                display: 'flex',
                gap: 6,
                overflowX: 'auto',
                paddingBottom: 2,
                msOverflowStyle: 'none',
                scrollbarWidth: 'none',
              }}
            >
              {CATEGORIES.map(cat => {
                const isCatActive = selectedCategory === cat;
                const count = cat === 'All' ? SOUND_TRACKS.length : SOUND_TRACKS.filter(t => t.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    style={{
                      whiteSpace: 'nowrap',
                      padding: '5px 12px',
                      borderRadius: 999,
                      border: isCatActive ? '1.5px solid #4f46e5' : '1px solid #e2e8f0',
                      background: isCatActive ? '#4f46e5' : '#ffffff',
                      color: isCatActive ? '#ffffff' : '#64748b',
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>

            {/* Sound Grid with custom scrollbar */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 8,
                maxHeight: 260,
                overflowY: 'auto',
                paddingRight: 4,
              }}
            >
              {displayedTracks.map(t => {
                const isSelected = activeSound === t.id;
                const isCurrentlyPlaying = isSelected && playing;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectSound(t.id)}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      gap: 4,
                      padding: '10px 12px',
                      borderRadius: 16,
                      border: isSelected
                        ? '2px solid #6366f1'
                        : '1.5px solid rgba(148, 163, 184, 0.18)',
                      background: isSelected
                        ? 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)'
                        : '#f8fafc',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.18s ease',
                      transform: isCurrentlyPlaying ? 'scale(1.02)' : 'none',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                      <span style={{ fontSize: 22 }}>{t.emoji}</span>
                      {isCurrentlyPlaying && (
                        <span style={{ fontSize: 10, color: '#4f46e5', fontWeight: 800 }}>
                          🔊 ON
                        </span>
                      )}
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: '#0f172a', lineHeight: 1.2 }}>
                      {t.name}
                    </span>
                    <span style={{ fontSize: 10, color: '#64748b', lineHeight: 1.2 }}>
                      {t.category}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Volume Control */}
            <div style={{ background: '#f8fafc', padding: '12px 14px', borderRadius: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600, color: '#475569' }}>
                <span>🔊 Volume</span>
                <span>{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={volume}
                onChange={handleVolumeChange}
                style={{ width: '100%', accentColor: '#6366f1', cursor: 'pointer' }}
              />
            </div>

            {/* Sleep Timer */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, fontWeight: 600, color: '#475569' }}>
                <span>⏳ Auto-stop Timer</span>
                {secondsRemaining !== null && (
                  <span style={{ color: '#4f46e5', fontWeight: 700 }}>
                    Stops in {formatTime(secondsRemaining)}
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                {[
                  { label: 'Off', val: null },
                  { label: '15m', val: 15 },
                  { label: '30m', val: 30 },
                  { label: '60m', val: 60 },
                ].map(opt => (
                  <button
                    key={String(opt.val)}
                    type="button"
                    onClick={() => setTimerMinutes(opt.val)}
                    style={{
                      flex: 1,
                      padding: '6px 0',
                      borderRadius: 10,
                      fontSize: 11,
                      fontWeight: 600,
                      border: timerMinutes === opt.val ? '1.5px solid #6366f1' : '1px solid rgba(148,163,184,0.3)',
                      background: timerMinutes === opt.val ? '#e0e7ff' : '#fff',
                      color: timerMinutes === opt.val ? '#4338ca' : '#64748b',
                      cursor: 'pointer',
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Notice */}
            <div style={{ textAlign: 'center', fontSize: 11, color: '#94a3b8' }}>
              💡 Zero network data • Works 100% offline via Web Audio synthesis
            </div>
          </div>
        </div>
      )}
    </>
  );
}
