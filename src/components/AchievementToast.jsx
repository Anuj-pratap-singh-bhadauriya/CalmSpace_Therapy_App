import React, { useEffect } from 'react';
import { useGamification } from '../context/GamificationContext';
import { PAGES } from '../utils/constants';

export default function AchievementToast({ setCurrentPage }) {
  const { unlockNotification, dismissNotification } = useGamification();

  useEffect(() => {
    if (!unlockNotification) return;

    const timer = setTimeout(() => {
      dismissNotification();
    }, 6000);

    return () => clearTimeout(timer);
  }, [unlockNotification, dismissNotification]);

  if (!unlockNotification) return null;

  const { badge, xpEarned } = unlockNotification;

  const handleOpenAchievements = () => {
    dismissNotification();
    setCurrentPage?.(PAGES.ACHIEVEMENTS);
  };

  return (
    <aside
      aria-live="polite"
      style={{
        position: 'fixed',
        top: 24,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 99999,
        maxWidth: 420,
        width: 'calc(100% - 32px)',
        pointerEvents: 'auto',
        animation: 'slideDown 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div
        onClick={handleOpenAchievements}
        style={{
          background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #4338ca 100%)',
          borderRadius: 20,
          padding: '16px 20px',
          boxShadow: '0 20px 50px rgba(79, 70, 229, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.15)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          cursor: 'pointer',
          backdropFilter: 'blur(16px)',
          border: '1.5px solid rgba(165, 180, 252, 0.4)',
        }}
      >
        {/* Glowing Badge Icon */}
        <div
          style={{
            fontSize: 34,
            width: 52,
            height: 52,
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(251, 191, 36, 0.5)',
            border: '2px solid rgba(251, 191, 36, 0.6)',
            flexShrink: 0,
          }}
        >
          {badge.emoji}
        </div>

        {/* Text Details */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#fbbf24', textTransform: 'uppercase', letterSpacing: 0.5 }}>
              🏆 Achievement Unlocked!
            </span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 700,
                background: 'rgba(251, 191, 36, 0.2)',
                color: '#fef08a',
                padding: '2px 8px',
                borderRadius: 999,
              }}
            >
              +{xpEarned} XP
            </span>
          </div>
          <div
            style={{
              fontSize: 16,
              fontWeight: 800,
              color: '#ffffff',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {badge.title}
          </div>
          <div style={{ fontSize: 12, color: '#c7d2fe', marginTop: 2 }}>
            Tap to view all badges & level progress →
          </div>
        </div>

        {/* Close button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            dismissNotification();
          }}
          style={{
            border: 'none',
            background: 'rgba(255, 255, 255, 0.15)',
            borderRadius: '50%',
            width: 28,
            height: 28,
            color: '#c7d2fe',
            fontSize: 14,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          ✕
        </button>
      </div>
    </aside>
  );
}
