import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { BADGES, getLevelForXp } from '../utils/badges';
import { playAchievementChime } from '../utils/soundscapes';

const STORAGE_KEY = 'calmspace_gamification';

const DEFAULT_STATS = {
  xp: 150, // Starter bonus for beginning their mindfulness journey
  streak: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  breathingCount: 0,
  journalCount: 0,
  moodCount: 0,
  chatCount: 0,
  soundsPlayedCount: 0,
  breathPatternsTried: [],
  uniqueSoundsList: [],
  nightSessionCompleted: false,
  unlockedBadges: {},
};

export const GamificationContext = createContext({
  stats: DEFAULT_STATS,
  xp: 150,
  levelInfo: getLevelForXp(150),
  unlockedBadges: {},
  unlockNotification: null,
  dismissNotification: () => {},
  trackAction: () => {},
  badges: BADGES,
});

export function GamificationProvider({ children }) {
  const [stats, setStats] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...DEFAULT_STATS, ...parsed };
      }
    } catch (e) {
      console.warn('Failed to load gamification state from localStorage', e);
    }
    return DEFAULT_STATS;
  });

  const [unlockNotification, setUnlockNotification] = useState(null);

  // Sync to localStorage
  const saveStats = useCallback((updatedStats) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStats));
    } catch (e) {
      console.warn('Failed to save gamification state', e);
    }
  }, []);

  // Update streak on day change
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (stats.lastActiveDate !== today) {
      setStats((prev) => {
        const prevDate = new Date(prev.lastActiveDate);
        const currDate = new Date(today);
        const diffDays = Math.round((currDate - prevDate) / (1000 * 60 * 60 * 24));

        let newStreak = prev.streak || 1;
        if (diffDays === 1) {
          newStreak += 1; // Continued streak!
        } else if (diffDays > 1) {
          newStreak = 1; // Streak reset
        }

        const updated = {
          ...prev,
          streak: newStreak,
          lastActiveDate: today,
        };
        saveStats(updated);
        return updated;
      });
    }
  }, [saveStats, stats.lastActiveDate]);

  const levelInfo = getLevelForXp(stats.xp);

  const dismissNotification = useCallback(() => {
    setUnlockNotification(null);
  }, []);

  const trackAction = useCallback((actionType, payload = {}) => {
    setStats((prev) => {
      const newStats = { ...prev };
      let actionXp = 0;

      // 1. Process Action & XP Award
      switch (actionType) {
        case 'BREATHE_COMPLETE': {
          newStats.breathingCount = (newStats.breathingCount || 0) + 1;
          actionXp = 100;
          if (payload.patternId && !newStats.breathPatternsTried.includes(payload.patternId)) {
            newStats.breathPatternsTried = [...newStats.breathPatternsTried, payload.patternId];
          }
          break;
        }
        case 'JOURNAL_CREATED': {
          newStats.journalCount = (newStats.journalCount || 0) + 1;
          actionXp = 75;
          break;
        }
        case 'MOOD_LOGGED': {
          newStats.moodCount = (newStats.moodCount || 0) + 1;
          actionXp = 50;
          break;
        }
        case 'CHAT_SENT': {
          newStats.chatCount = (newStats.chatCount || 0) + 1;
          actionXp = 20;
          break;
        }
        case 'SOUND_PLAYED': {
          newStats.soundsPlayedCount = (newStats.soundsPlayedCount || 0) + 1;
          actionXp = 25;
          if (payload.soundId && !newStats.uniqueSoundsList.includes(payload.soundId)) {
            newStats.uniqueSoundsList = [...newStats.uniqueSoundsList, payload.soundId];
          }
          break;
        }
        default:
          break;
      }

      // Check night time check-in (after 9 PM or before 5 AM)
      const currentHour = new Date().getHours();
      if (currentHour >= 21 || currentHour < 5) {
        newStats.nightSessionCompleted = true;
      }

      newStats.xp = (newStats.xp || 0) + actionXp;

      // 2. Evaluate Badges Unlocking
      const currentUnlocked = { ...(newStats.unlockedBadges || {}) };
      const currentUnlockedCount = Object.keys(currentUnlocked).length;
      const currentLevel = getLevelForXp(newStats.xp).level;

      let newlyUnlocked = null;

      BADGES.forEach((badge) => {
        if (!currentUnlocked[badge.id]) {
          const isEligible = badge.check(newStats, currentUnlockedCount, currentLevel);
          if (isEligible) {
            currentUnlocked[badge.id] = {
              unlockedAt: new Date().toISOString(),
              title: badge.title,
              emoji: badge.emoji,
              xp: badge.xp,
            };
            newStats.xp += badge.xp; // Award bonus badge XP
            newlyUnlocked = badge;
          }
        }
      });

      newStats.unlockedBadges = currentUnlocked;
      saveStats(newStats);

      // 3. Trigger celebration chime and notification banner
      if (newlyUnlocked) {
        playAchievementChime();
        setUnlockNotification({
          badge: newlyUnlocked,
          xpEarned: newlyUnlocked.xp + actionXp,
          timestamp: Date.now(),
        });
      }

      return newStats;
    });
  }, [saveStats]);

  return (
    <GamificationContext.Provider
      value={{
        stats,
        xp: stats.xp,
        levelInfo,
        unlockedBadges: stats.unlockedBadges || {},
        unlockNotification,
        dismissNotification,
        trackAction,
        badges: BADGES,
      }}
    >
      {children}
    </GamificationContext.Provider>
  );
}

export function useGamification() {
  return useContext(GamificationContext);
}
