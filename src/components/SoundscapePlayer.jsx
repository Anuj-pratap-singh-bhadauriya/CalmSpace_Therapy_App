import React, { useState, useEffect, useRef } from 'react';
import {
  SOUND_TRACKS,
  playSoundscape,
  stopSoundscape,
  setSoundscapeVolume
} from '../utils/soundscapes';

export default function SoundscapePlayer() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSound, setActiveSound] = useState('rain');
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
  };

  const handleTogglePlay = () => {
    if (playing) {
      handleStop();
    } else {
      playSoundscape(activeSound, volume);
      setPlaying(true);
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
              : 'rgba(255, 255, 255, 0.92)',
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
          <span>
            {playing ? `${currentTrackObj.name}` : 'Relaxing Sounds'}
          </span>
          {playing && (
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#10b981',
                boxShadow: '0 0 8px #10b981',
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
            padding: 24,
            pointerEvents: 'none',
          }}
        >
          {/* Backdrop click closer */}
          <div
            onClick={() => setIsOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.25)',
              backdropFilter: 'blur(4px)',
              pointerEvents: 'auto',
            }}
          />

          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 420,
              maxHeight: '90vh',
              overflowY: 'auto',
              background: '#ffffff',
              borderRadius: 28,
              padding: '24px 22px',
              boxShadow: '0 30px 70px rgba(15, 23, 42, 0.25)',
              border: '1px solid rgba(99, 102, 241, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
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
                    Nature Soundscapes
                  </h3>
                </div>
                <p style={{ margin: '4px 0 0', fontSize: 12, color: '#64748b' }}>
                  Relaxing background audio for breathing, journaling & sleep.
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
                }}
              >
                ✕
              </button>
            </div>

            {/* Sound Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
              {SOUND_TRACKS.map(t => {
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
                      padding: '12px 14px',
                      borderRadius: 18,
                      border: isSelected
                        ? '2px solid #6366f1'
                        : '1.5px solid rgba(148, 163, 184, 0.2)',
                      background: isSelected
                        ? 'linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)'
                        : '#f8fafc',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s ease',
                      transform: isCurrentlyPlaying ? 'scale(1.02)' : 'none',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                      <span style={{ fontSize: 24 }}>{t.emoji}</span>
                      {isCurrentlyPlaying && (
                        <span style={{ fontSize: 11, color: '#4f46e5', fontWeight: 700 }}>
                          Playing 🔊
                        </span>
                      )}
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#0f172a' }}>
                      {t.name}
                    </span>
                    <span style={{ fontSize: 11, color: '#64748b', lineHeight: 1.25 }}>
                      {t.category}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Volume Control */}
            <div style={{ background: '#f8fafc', padding: '14px 16px', borderRadius: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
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
                      fontSize: 12,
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

            {/* Master Control Buttons */}
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                onClick={handleTogglePlay}
                style={{
                  flex: 1,
                  padding: '12px 18px',
                  borderRadius: 16,
                  border: 'none',
                  background: playing
                    ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
                    : 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: 'pointer',
                  boxShadow: '0 8px 20px rgba(99, 102, 241, 0.3)',
                  transition: 'all 0.2s ease',
                }}
              >
                {playing ? '⏸ Pause Soundscape' : '▶ Play Soundscape'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
