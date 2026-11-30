import React, { useState, useMemo } from 'react';
import { useGamification } from '../context/GamificationContext';
import { BADGE_TIERS } from '../utils/badges';

const styles = {
  page: {
    minHeight: '100vh',
    padding: '32px 20px 96px',
    background: 'linear-gradient(135deg, #f0fdf4 0%, #f8fafc 40%, #eef2ff 100%)',
  },
  content: {
    maxWidth: 1080,
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
  },
  header: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 'clamp(26px, 5vw, 34px)',
    fontWeight: 800,
    color: '#0f172a',
    margin: 0,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 'clamp(13px, 3vw, 15px)',
    color: '#64748b',
    margin: 0,
    maxWidth: 620,
    lineHeight: 1.5,
  },
  levelHero: {
    borderRadius: 24,
    padding: '24px 26px',
    background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #4338ca 100%)',
    color: '#ffffff',
    boxShadow: '0 20px 50px rgba(49, 46, 129, 0.25)',
    display: 'flex',
    flexDirection: 'column',
    gap: 18,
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
    gap: 14,
  },
  levelEmoji: {
    fontSize: 'clamp(36px, 8vw, 44px)',
    width: 68,
    height: 68,
    borderRadius: '50%',
    background: 'rgba(255, 255, 255, 0.12)',
    border: '2px solid rgba(251, 191, 36, 0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 20px rgba(251, 191, 36, 0.35)',
    flexShrink: 0,
  },
  levelTitle: {
    fontSize: 'clamp(20px, 4.5vw, 24px)',
    fontWeight: 800,
    margin: 0,
    color: '#ffffff',
  },
  levelSub: {
    fontSize: 13,
    color: '#c7d2fe',
    marginTop: 3,
  },
  heroActionsRight: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  xpPill: {
    background: 'rgba(251, 191, 36, 0.2)',
    color: '#fef08a',
    border: '1px solid rgba(251, 191, 36, 0.4)',
    padding: '8px 16px',
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 700,
  },
  syncBtn: {
    background: 'rgba(255, 255, 255, 0.14)',
    color: '#ffffff',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    padding: '8px 14px',
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    transition: 'all 0.2s ease',
  },
  progressContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  progressBarBg: {
    height: 10,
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: 12,
  },
  statCard: {
    background: '#ffffff',
    borderRadius: 18,
    padding: '14px 16px',
    boxShadow: '0 4px 14px rgba(15, 23, 42, 0.05)',
    border: '1px solid #f1f5f9',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  statVal: {
    fontSize: 'clamp(18px, 4vw, 20px)',
    fontWeight: 800,
    color: '#0f172a',
  },
  statLabel: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: 500,
    marginTop: 2,
  },
  controlsRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 12,
  },
  filterBar: {
    display: 'flex',
    gap: 6,
    overflowX: 'auto',
    paddingBottom: 2,
    msOverflowStyle: 'none',
    scrollbarWidth: 'none',
    flex: 1,
  },
  filterBtn: {
    padding: '7px 14px',
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.15s ease',
    whiteSpace: 'nowrap',
    border: 'none',
  },
  searchInput: {
    padding: '8px 14px',
    borderRadius: 999,
    border: '1.5px solid #e2e8f0',
    background: '#ffffff',
    fontSize: 12,
    color: '#1e293b',
    outline: 'none',
    width: '100%',
    maxWidth: 220,
  },
  badgesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 255px), 1fr))',
    gap: 14,
  },
  badgeCard: {
    borderRadius: 20,
    padding: '18px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    transition: 'transform 0.18s ease, box-shadow 0.18s ease',
    position: 'relative',
    cursor: 'pointer',
  },
};

const CATEGORIES = ['All', 'Unlocked', 'Locked', 'Practices', 'Streaks', 'Exploration', 'Special'];

export default function AchievementsScreen({ setCurrentPage }) {
  const { stats, xp, levelInfo, unlockedBadges, badges, syncWithHistory } = useGamification();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBadgeModal, setSelectedBadgeModal] = useState(null);
  const [syncedBanner, setSyncedBanner] = useState(false);

  const unlockedCount = Object.keys(unlockedBadges || {}).length;
  const totalBadges = badges.length;
  const completionPercentage = Math.round((unlockedCount / totalBadges) * 100);

  const handleManualSync = () => {
    syncWithHistory?.();
    setSyncedBanner(true);
    setTimeout(() => setSyncedBanner(false), 2500);
  };

  const filteredBadges = useMemo(() => {
    return badges.filter((b) => {
      const isUnlocked = Boolean(unlockedBadges[b.id]);
      if (selectedCategory === 'Unlocked' && !isUnlocked) return false;
      if (selectedCategory === 'Locked' && isUnlocked) return false;
      if (selectedCategory !== 'All' && selectedCategory !== 'Unlocked' && selectedCategory !== 'Locked') {
        if (b.category !== selectedCategory) return false;
      }
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        return b.title.toLowerCase().includes(q) || b.description.toLowerCase().includes(q);
      }
      return true;
    });
  }, [badges, unlockedBadges, selectedCategory, searchTerm]);

  const handleShortcutAction = (badge) => {
    setSelectedBadgeModal(null);
    if (badge.targetPage) {
      setCurrentPage?.(badge.targetPage);
    }
  };

  return (
    <div style={styles.page} className="responsive-page">
      <div style={styles.content}>
        {/* Header */}
        <header style={styles.header}>
          <h1 style={styles.title}>🏆 Mindful Achievements & Milestones</h1>
          <p style={styles.subtitle}>
            Build sustainable daily self-care habits. Earn Mindful XP, advance through zen ranks, and unlock mindful badges.
          </p>
        </header>

        {/* Level & Rank Hero Banner */}
        <section style={styles.levelHero} className="responsive-hero">
          <div style={styles.levelTopRow}>
            <div style={styles.levelBadgeContainer}>
              <div style={styles.levelEmoji}>{levelInfo.emoji}</div>
              <div>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#fbbf24', textTransform: 'uppercase', letterSpacing: 1 }}>
                  Level {levelInfo.level} Tier
                </span>
                <h2 style={styles.levelTitle}>{levelInfo.title}</h2>
                <div style={styles.levelSub}>
                  {levelInfo.nextLevel
                    ? `${levelInfo.xpToNext} XP needed to reach ${levelInfo.nextLevel.title}`
                    : '🎉 Highest Mindfulness Master Rank Unlocked!'}
                </div>
              </div>
            </div>

            <div style={styles.heroActionsRight}>
              <button
                type="button"
                onClick={handleManualSync}
                style={styles.syncBtn}
                title="Sync with existing journal and mood history"
              >
                <span>🔄</span>
                <span>{syncedBanner ? 'Synced!' : 'Sync History'}</span>
              </button>
              <div style={styles.xpPill}>
                ✨ {xp} Mindful XP
              </div>
            </div>
          </div>

          <div style={styles.progressContainer}>
            <div style={styles.progressLabels}>
              <span>{levelInfo.description || 'Level Progress'}</span>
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

        {/* Stats Row */}
        <div style={styles.statsRow}>
          <div style={styles.statCard} className="responsive-card">
            <span style={{ fontSize: 24 }}>🏅</span>
            <div>
              <div style={styles.statVal}>
                {unlockedCount} / {totalBadges}
              </div>
              <div style={styles.statLabel}>{completionPercentage}% Badges</div>
            </div>
          </div>

          <div style={styles.statCard} className="responsive-card">
            <span style={{ fontSize: 24 }}>🔥</span>
            <div>
              <div style={styles.statVal}>{stats.streak || 1} Days</div>
              <div style={styles.statLabel}>Current Streak</div>
            </div>
          </div>

          <div style={styles.statCard} className="responsive-card">
            <span style={{ fontSize: 24 }}>🫁</span>
            <div>
              <div style={styles.statVal}>{stats.breathingCount || 0}</div>
              <div style={styles.statLabel}>Breathing Sessions</div>
            </div>
          </div>

          <div style={styles.statCard} className="responsive-card">
            <span style={{ fontSize: 24 }}>✍️</span>
            <div>
              <div style={styles.statVal}>{stats.journalCount || 0}</div>
              <div style={styles.statLabel}>Journal Entries</div>
            </div>
          </div>
        </div>

        {/* Filter and Search Controls */}
        <div style={styles.controlsRow}>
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
                    boxShadow: isActive ? '0 4px 12px rgba(79, 70, 229, 0.25)' : 'none',
                    border: isActive ? '1px solid #4f46e5' : '1px solid #e2e8f0',
                  }}
                >
                  {cat}{countBadge}
                </button>
              );
            })}
          </div>

          <input
            type="text"
            placeholder="Search badges..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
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
                    ? `0 10px 24px ${tierStyle.border}22`
                    : '0 2px 6px rgba(15, 23, 42, 0.03)',
                  opacity: isUnlocked ? 1 : 0.88,
                }}
              >
                {/* Top Badge Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div
                    style={{
                      fontSize: 28,
                      width: 50,
                      height: 50,
                      borderRadius: '50%',
                      background: isUnlocked ? tierStyle.bg : '#e2e8f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: isUnlocked ? `0 0 14px ${tierStyle.border}35` : 'none',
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
                      fontSize: 15,
                      fontWeight: 700,
                      color: isUnlocked ? '#0f172a' : '#475569',
                    }}
                  >
                    {badge.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 12, color: '#64748b', lineHeight: 1.4 }}>
                    {badge.description}
                  </p>
                </div>

                {/* Progress or Unlock Status */}
                <div style={{ marginTop: 'auto', paddingTop: 6 }}>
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
                        <span style={{ fontSize: 11, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 4 }}>
                          🔒 Tap for details & tips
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

      {/* Interactive Badge Detail Modal */}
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
            background: 'rgba(15, 23, 42, 0.5)',
            backdropFilter: 'blur(6px)',
          }}
          onClick={() => setSelectedBadgeModal(null)}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: 24,
              padding: '28px 22px',
              maxWidth: 440,
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 16,
              boxShadow: '0 25px 60px rgba(15, 23, 42, 0.3)',
              position: 'relative',
              animation: 'slideUp 0.25s ease-out',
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

            {/* Glowing Icon */}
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
                boxShadow: `0 0 24px ${BADGE_TIERS[selectedBadgeModal.tier].border}44`,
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
                {selectedBadgeModal.tier} Tier • {selectedBadgeModal.category}
              </span>
              <h3 style={{ margin: '4px 0 6px', fontSize: 20, color: '#0f172a' }}>
                {selectedBadgeModal.title}
              </h3>
              <p style={{ margin: 0, fontSize: 13, color: '#64748b', lineHeight: 1.45 }}>
                {selectedBadgeModal.description}
              </p>
            </div>

            {/* Clinical Benefit Callout */}
            {selectedBadgeModal.clinicalBenefit && (
              <div
                style={{
                  background: '#f0fdf4',
                  border: '1px solid #bbf7d0',
                  borderRadius: 14,
                  padding: '10px 14px',
                  textAlign: 'left',
                  fontSize: 12,
                  color: '#166534',
                  lineHeight: 1.4,
                  width: '100%',
                }}
              >
                <span style={{ fontWeight: 700 }}>🔬 Therapeutic Impact: </span>
                {selectedBadgeModal.clinicalBenefit}
              </div>
            )}

            {/* Reward Pill */}
            <div
              style={{
                padding: '8px 16px',
                borderRadius: 12,
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                width: '100%',
                fontSize: 12,
                fontWeight: 600,
                color: '#4f46e5',
              }}
            >
              Reward: +{selectedBadgeModal.xp} Mindful XP
              {unlockedBadges[selectedBadgeModal.id] && ' (Earned ✓)'}
            </div>

            {/* Action Shortcut Button */}
            <button
              type="button"
              onClick={() => handleShortcutAction(selectedBadgeModal)}
              style={{
                width: '100%',
                padding: '12px 20px',
                borderRadius: 14,
                border: 'none',
                background: unlockedBadges[selectedBadgeModal.id]
                  ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                  : 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                color: '#fff',
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 8px 20px rgba(79, 70, 229, 0.25)',
              }}
            >
              {unlockedBadges[selectedBadgeModal.id]
                ? `✓ Completed • Practice Again (+XP) →`
                : `${selectedBadgeModal.actionLabel || 'Start Mindful Habit'} (+${selectedBadgeModal.xp} XP) →`}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
