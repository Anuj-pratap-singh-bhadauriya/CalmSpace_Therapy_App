import React, { useState, useMemo } from 'react';
import { useGamification } from '../context/GamificationContext';
import { BADGE_TIERS } from '../utils/badges';
import { PAGES } from '../utils/constants';

const styles = {
  page: {
    minHeight: '100vh',
    padding: '36px 24px 96px',
    background: 'linear-gradient(135deg, #f0fdf4 0%, #f8fafc 40%, #eef2ff 100%)',
  },
  content: {
    maxWidth: 1100,
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 28,
  },
  header: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: 800,
    color: '#0f172a',
    margin: 0,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748b',
    margin: 0,
    maxWidth: 600,
    lineHeight: 1.5,
  },
  levelHero: {
    borderRadius: 24,
    padding: '28px 32px',
    background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #4338ca 100%)',
    color: '#ffffff',
    boxShadow: '0 20px 50px rgba(49, 46, 129, 0.25)',
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  levelTopRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 16,
  },
  levelBadgeContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
  },
  levelEmoji: {
    fontSize: 48,
    width: 72,
    height: 72,
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.12)',
    border: '2px solid rgba(251, 191, 36, 0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 24px rgba(251, 191, 36, 0.4)',
    flexShrink: 0,
  },
  levelTitle: {
    fontSize: 24,
    fontWeight: 800,
    margin: 0,
    color: '#ffffff',
  },
  levelSub: {
    fontSize: 13,
    color: '#c7d2fe',
    marginTop: 4,
  },
  xpPill: {
    background: 'rgba(251, 191, 36, 0.2)',
    color: '#fef08a',
    border: '1px solid rgba(251, 191, 36, 0.4)',
    padding: '8px 16px',
    borderRadius: 999,
    fontSize: 14,
    fontWeight: 700,
  },
  progressContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  progressBarBg: {
    height: 12,
    background: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%)',
    borderRadius: 999,
    transition: 'width 0.4s ease',
  },
  progressLabels: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: 12,
    color: '#e0e7ff',
    fontWeight: 500,
  },
  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: 14,
  },
  statCard: {
    background: '#ffffff',
    borderRadius: 18,
    padding: '16px 20px',
    boxShadow: '0 4px 16px rgba(15, 23, 42, 0.05)',
    border: '1px solid #f1f5f9',
    display: 'flex',
    alignItems: 'center',
    gap: 14,
  },
  statVal: {
    fontSize: 20,
    fontWeight: 800,
    color: '#0f172a',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: 500,
  },
  filterBar: {
    display: 'flex',
    gap: 8,
    overflowX: 'auto',
    paddingBottom: 4,
    msOverflowStyle: 'none',
    scrollbarWidth: 'none',
  },
  filterBtn: {
    padding: '8px 16px',
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    whiteSpace: 'nowrap',
    border: 'none',
  },
  badgesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
    gap: 16,
  },
  badgeCard: {
    borderRadius: 20,
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    position: 'relative',
    cursor: 'pointer',
  },
};

const CATEGORIES = ['All', 'Unlocked', 'Locked', 'Practices', 'Streaks', 'Exploration', 'Special'];

export default function AchievementsScreen({ setCurrentPage }) {
  const { stats, xp, levelInfo, unlockedBadges, badges } = useGamification();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBadgeModal, setSelectedBadgeModal] = useState(null);

  const unlockedCount = Object.keys(unlockedBadges).length;
  const totalBadges = badges.length;
  const completionPercentage = Math.round((unlockedCount / totalBadges) * 100);

  const filteredBadges = useMemo(() => {
    return badges.filter((b) => {
      const isUnlocked = Boolean(unlockedBadges[b.id]);
      if (selectedCategory === 'All') return true;
      if (selectedCategory === 'Unlocked') return isUnlocked;
      if (selectedCategory === 'Locked') return !isUnlocked;
      return b.category === selectedCategory;
    });
  }, [badges, unlockedBadges, selectedCategory]);

  const handleShortcutAction = (badge) => {
    setSelectedBadgeModal(null);
    if (badge.category === 'Practices') {
      if (badge.id.includes('breath')) setCurrentPage?.(PAGES.BREATHE);
      else if (badge.id.includes('journal') || badge.id.includes('gratitude') || badge.id.includes('reflective')) setCurrentPage?.(PAGES.JOURNAL);
      else if (badge.id.includes('mood') || badge.id.includes('aware') || badge.id.includes('emotional')) setCurrentPage?.(PAGES.MOOD);
      else if (badge.id.includes('chat') || badge.id.includes('heart')) setCurrentPage?.(PAGES.CHAT);
    } else if (badge.category === 'Exploration') {
      if (badge.id.includes('breath')) setCurrentPage?.(PAGES.BREATHE);
    } else {
      setCurrentPage?.(PAGES.HOME);
    }
  };

  return (
    <div style={styles.page} className="responsive-page">
      <div style={styles.content}>
        {/* Header */}
        <header style={styles.header}>
          <h1 style={styles.title}>🏆 Mindful Achievements & Milestones</h1>
          <p style={styles.subtitle}>
            Celebrate small daily acts of self-care. Earn Mindful XP, build healthy mental habits, and unlock mindful badges.
          </p>
        </header>

        {/* Level & Rank Hero Banner */}
        <section style={styles.levelHero} className="responsive-hero">
          <div style={styles.levelTopRow}>
            <div style={styles.levelBadgeContainer}>
              <div style={styles.levelEmoji}>{levelInfo.emoji}</div>
              <div>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#fbbf24', textTransform: 'uppercase', letterSpacing: 1 }}>
                  Level {levelInfo.level} Tier
                </span>
                <h2 style={styles.levelTitle}>{levelInfo.title}</h2>
                <div style={styles.levelSub}>
                  {levelInfo.nextLevel
                    ? `${levelInfo.xpToNext} XP needed to reach ${levelInfo.nextLevel.title}`
                    : '🎉 Maximum Mindful Rank Achieved!'}
                </div>
              </div>
            </div>

            <div style={styles.xpPill}>
              ✨ {xp} Total Mindful XP
            </div>
          </div>

          <div style={styles.progressContainer}>
            <div style={styles.progressLabels}>
              <span>Level Progress</span>
              <span>{levelInfo.progressPercent}%</span>
            </div>
            <div style={styles.progressBarBg}>
              <div
                style={{
                  ...styles.progressBarFill,
                  width: `${levelInfo.progressPercent}%`,
                }}
              />
            </div>
          </div>
        </section>

        {/* Quick Stats Counter Row */}
        <div style={styles.statsRow}>
          <div style={styles.statCard} className="responsive-card">
            <span style={{ fontSize: 28 }}>🏅</span>
            <div>
              <div style={styles.statVal}>
                {unlockedCount} / {totalBadges}
              </div>
              <div style={styles.statLabel}>{completionPercentage}% Badges Unlocked</div>
            </div>
          </div>

          <div style={styles.statCard} className="responsive-card">
            <span style={{ fontSize: 28 }}>🔥</span>
            <div>
              <div style={styles.statVal}>{stats.streak || 1} Days</div>
              <div style={styles.statLabel}>Current Daily Streak</div>
            </div>
          </div>

          <div style={styles.statCard} className="responsive-card">
            <span style={{ fontSize: 28 }}>🫁</span>
            <div>
              <div style={styles.statVal}>{stats.breathingCount || 0} Sessions</div>
              <div style={styles.statLabel}>Mindful Breathing</div>
            </div>
          </div>

          <div style={styles.statCard} className="responsive-card">
            <span style={{ fontSize: 28 }}>✍️</span>
            <div>
              <div style={styles.statVal}>{stats.journalCount || 0} Entries</div>
              <div style={styles.statLabel}>Journal Reflections</div>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div style={styles.filterBar}>
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            let countBadge = '';
            if (cat === 'All') countBadge = ` (${totalBadges})`;
            else if (cat === 'Unlocked') countBadge = ` (${unlockedCount})`;
            else if (cat === 'Locked') countBadge = ` (${totalBadges - unlockedCount})`;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                style={{
                  ...styles.filterBtn,
                  background: isActive ? '#4f46e5' : '#ffffff',
                  color: isActive ? '#ffffff' : '#64748b',
                  boxShadow: isActive ? '0 4px 14px rgba(79, 70, 229, 0.3)' : '0 2px 6px rgba(15, 23, 42, 0.05)',
                  border: isActive ? '1px solid #4f46e5' : '1px solid #e2e8f0',
                }}
              >
                {cat}{countBadge}
              </button>
            );
          })}
        </div>

        {/* Badges Grid */}
        <div style={styles.badgesGrid}>
          {filteredBadges.map((badge) => {
            const isUnlocked = Boolean(unlockedBadges[badge.id]);
            const unlockData = unlockedBadges[badge.id];
            const tierStyle = BADGE_TIERS[badge.tier] || BADGE_TIERS.BRONZE;
            const progress = badge.progress ? badge.progress(stats, unlockedCount) : null;

            return (
              <div
                key={badge.id}
                onClick={() => setSelectedBadgeModal(badge)}
                style={{
                  ...styles.badgeCard,
                  background: isUnlocked ? '#ffffff' : '#f8fafc',
                  border: isUnlocked ? `2px solid ${tierStyle.border}` : '1.5px dashed #cbd5e1',
                  boxShadow: isUnlocked
                    ? `0 12px 28px ${tierStyle.border}25`
                    : '0 2px 8px rgba(15, 23, 42, 0.03)',
                  opacity: isUnlocked ? 1 : 0.88,
                }}
              >
                {/* Top Badge Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div
                    style={{
                      fontSize: 32,
                      width: 54,
                      height: 54,
                      borderRadius: '50%',
                      background: isUnlocked ? tierStyle.bg : '#e2e8f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: isUnlocked ? `0 0 16px ${tierStyle.border}44` : 'none',
                      border: isUnlocked ? `2px solid ${tierStyle.border}` : '1.5px solid #94a3b8',
                      filter: isUnlocked ? 'none' : 'grayscale(1)',
                    }}
                  >
                    {badge.emoji}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 800,
                        color: tierStyle.color,
                        background: tierStyle.bg,
                        border: `1px solid ${tierStyle.border}`,
                        padding: '2px 8px',
                        borderRadius: 999,
                        textTransform: 'uppercase',
                        letterSpacing: 0.5,
                      }}
                    >
                      {tierStyle.label}
                    </span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#4f46e5' }}>
                      +{badge.xp} XP
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3
                    style={{
                      margin: '0 0 4px',
                      fontSize: 16,
                      fontWeight: 700,
                      color: isUnlocked ? '#0f172a' : '#475569',
                    }}
                  >
                    {badge.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 13, color: '#64748b', lineHeight: 1.4 }}>
                    {badge.description}
                  </p>
                </div>

                {/* Progress or Unlock Status */}
                <div style={{ marginTop: 'auto', paddingTop: 8 }}>
                  {isUnlocked ? (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 12,
                        fontWeight: 700,
                        color: '#059669',
                      }}
                    >
                      <span>✓ Unlocked</span>
                      {unlockData?.unlockedAt && (
                        <span style={{ fontSize: 11, fontWeight: 500, color: '#94a3b8' }}>
                          • {new Date(unlockData.unlockedAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div>
                      {progress && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#64748b' }}>
                            <span>Progress</span>
                            <span>{progress.current} / {progress.max}</span>
                          </div>
                          <div style={{ height: 6, background: '#e2e8f0', borderRadius: 999, overflow: 'hidden' }}>
                            <div
                              style={{
                                height: '100%',
                                background: '#6366f1',
                                width: `${Math.min(100, (progress.current / progress.max) * 100)}%`,
                              }}
                            />
                          </div>
                        </div>
                      )}
                      {!progress && (
                        <span style={{ fontSize: 12, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 4 }}>
                          🔒 Locked • Click for details
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Badge Detail Modal */}
      {selectedBadgeModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            background: 'rgba(15, 23, 42, 0.45)',
            backdropFilter: 'blur(6px)',
          }}
          onClick={() => setSelectedBadgeModal(null)}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: 24,
              padding: '28px 24px',
              maxWidth: 420,
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 16,
              boxShadow: '0 25px 60px rgba(15, 23, 42, 0.25)',
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedBadgeModal(null)}
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                border: 'none',
                background: '#f1f5f9',
                borderRadius: '50%',
                width: 32,
                height: 32,
                cursor: 'pointer',
                color: '#64748b',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ✕
            </button>

            <div
              style={{
                fontSize: 44,
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: BADGE_TIERS[selectedBadgeModal.tier].bg,
                border: `3px solid ${BADGE_TIERS[selectedBadgeModal.tier].border}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 0 24px ${BADGE_TIERS[selectedBadgeModal.tier].border}55`,
              }}
            >
              {selectedBadgeModal.emoji}
            </div>

            <div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: BADGE_TIERS[selectedBadgeModal.tier].color,
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                {selectedBadgeModal.tier} Achievement
              </span>
              <h3 style={{ margin: '4px 0 6px', fontSize: 20, color: '#0f172a' }}>
                {selectedBadgeModal.title}
              </h3>
              <p style={{ margin: 0, fontSize: 14, color: '#64748b', lineHeight: 1.4 }}>
                {selectedBadgeModal.description}
              </p>
            </div>

            <div
              style={{
                padding: '10px 18px',
                borderRadius: 14,
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                width: '100%',
                fontSize: 13,
                fontWeight: 600,
                color: '#4f46e5',
              }}
            >
              Reward: +{selectedBadgeModal.xp} Mindful XP
            </div>

            <button
              type="button"
              onClick={() => handleShortcutAction(selectedBadgeModal)}
              style={{
                width: '100%',
                padding: '12px 20px',
                borderRadius: 14,
                border: 'none',
                background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                color: '#fff',
                fontSize: 14,
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 8px 20px rgba(79, 70, 229, 0.3)',
              }}
            >
              Go to Practice Screen →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
