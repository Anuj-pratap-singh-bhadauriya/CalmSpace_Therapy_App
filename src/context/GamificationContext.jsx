import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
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
  syncWithHistory: () => {},
});

export function GamificationProvider({ children }) {
  const [stats, setStats] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_STATS,
          ...parsed,
          breathPatternsTried: Array.isArray(parsed.breathPatternsTried) ? parsed.breathPatternsTried : [],
          uniqueSoundsList: Array.isArray(parsed.uniqueSoundsList) ? parsed.uniqueSoundsList : [],
          unlockedBadges: parsed.unlockedBadges && typeof parsed.unlockedBadges === 'object' ? parsed.unlockedBadges : {},
        };
      }
    } catch (e) {
      console.warn('Failed to load gamification state from localStorage', e);
    }
    return DEFAULT_STATS;
  });

  const [unlockNotification, setUnlockNotification] = useState(null);
  const notificationQueue = useRef([]);
  const isInitialSyncDone = useRef(false);

  // Sync state to localStorage
  const saveStats = useCallback((updatedStats) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStats));
    } catch (e) {
      console.warn('Failed to save gamification state', e);
    }
  }, []);

  // Show notification from queue
  const showNextNotification = useCallback(() => {
    if (notificationQueue.current.length > 0) {
      const next = notificationQueue.current.shift();
      setUnlockNotification(next);
      playAchievementChime();
    } else {
      setUnlockNotification(null);
    }
  }, []);

  const dismissNotification = useCallback(() => {
    showNextNotification();
  }, [showNextNotification]);

  // Comprehensive historical auto-sync with existing user actions in localStorage
  const syncWithHistory = useCallback(() => {
    try {
      // 1. Scan journals
      let actualJournalCount = 0;
      try {
        const journalsRaw = localStorage.getItem('calmspace_journals');
        const journals = journalsRaw ? JSON.parse(journalsRaw) : [];
        actualJournalCount = Array.isArray(journals) ? journals.length : 0;
      } catch {}

      // 2. Scan mood logs & calculate real streak
      let actualMoodCount = 0;
      let calculatedStreak = 0;
      try {
        const moodsRaw = localStorage.getItem('calmspace_mood_logs');
        const moods = moodsRaw ? JSON.parse(moodsRaw) : {};
        if (typeof moods === 'object' && moods !== null) {
          actualMoodCount = Object.keys(moods).length;

          const checkDate = new Date();
          while (true) {
            const y = checkDate.getFullYear();
            const m = String(checkDate.getMonth() + 1).padStart(2, '0');
            const d = String(checkDate.getDate()).padStart(2, '0');
            const key = `${y}-${m}-${d}`;
            if (moods[key]) {
              calculatedStreak++;
              checkDate.setDate(checkDate.getDate() - 1);
            } else {
              // Check yesterday if today hasn't been logged yet
              if (calculatedStreak === 0) {
                checkDate.setDate(checkDate.getDate() - 1);
                const yKey = `${checkDate.getFullYear()}-${String(checkDate.getMonth() + 1).padStart(2, '0')}-${String(checkDate.getDate()).padStart(2, '0')}`;
                if (moods[yKey]) {
                  calculatedStreak++;
                  checkDate.setDate(checkDate.getDate() - 1);
                  continue;
                }
              }
              break;
            }
          }
        }
      } catch {}

      setStats((prev) => {
        let changed = false;
        const synced = {
          ...prev,
          breathPatternsTried: Array.isArray(prev.breathPatternsTried) ? prev.breathPatternsTried : [],
          uniqueSoundsList: Array.isArray(prev.uniqueSoundsList) ? prev.uniqueSoundsList : [],
          unlockedBadges: prev.unlockedBadges && typeof prev.unlockedBadges === 'object' ? prev.unlockedBadges : {},
        };

        if (actualJournalCount > (synced.journalCount || 0)) {
          synced.journalCount = actualJournalCount;
          changed = true;
        }

        if (actualMoodCount > (synced.moodCount || 0)) {
          synced.moodCount = actualMoodCount;
          changed = true;
        }

        if (calculatedStreak > (synced.streak || 0)) {
          synced.streak = calculatedStreak;
          changed = true;
        }

        // Evaluate all badges against synced history
        const currentUnlocked = { ...synced.unlockedBadges };
        const unlockedCount = Object.keys(currentUnlocked).length;
        const currentLevel = getLevelForXp(synced.xp).level;

        BADGES.forEach((badge) => {
          if (!currentUnlocked[badge.id] && badge.check(synced, unlockedCount, currentLevel)) {
            currentUnlocked[badge.id] = {
              unlockedAt: new Date().toISOString(),
              title: badge.title,
              emoji: badge.emoji,
              xp: badge.xp,
            };
            synced.xp += badge.xp;
            changed = true;
          }
        });

        if (changed) {
          synced.unlockedBadges = currentUnlocked;
          saveStats(synced);
          return synced;
        }
        return prev;
      });
    } catch (err) {
      console.warn('Gamification historical sync error:', err);
    }
  }, [saveStats]);

  // Run auto-sync once on mount
  useEffect(() => {
    if (!isInitialSyncDone.current) {
      isInitialSyncDone.current = true;
      syncWithHistory();
    }
  }, [syncWithHistory]);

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
          newStreak += 1;
        } else if (diffDays > 1) {
          newStreak = 1;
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

  const trackAction = useCallback((actionType, payload = {}) => {
    setStats((prev) => {
      const newStats = {
        ...prev,
        breathPatternsTried: Array.isArray(prev.breathPatternsTried) ? [...prev.breathPatternsTried] : [],
        uniqueSoundsList: Array.isArray(prev.uniqueSoundsList) ? [...prev.uniqueSoundsList] : [],
        unlockedBadges: prev.unlockedBadges && typeof prev.unlockedBadges === 'object' ? { ...prev.unlockedBadges } : {},
      };
      let actionXp = 0;

      // 1. Process Action & XP Award
      switch (actionType) {
        case 'BREATHE_COMPLETE': {
          newStats.breathingCount = (newStats.breathingCount || 0) + 1;
          actionXp = 100;
          if (payload.patternId && !newStats.breathPatternsTried.includes(payload.patternId)) {
            newStats.breathPatternsTried.push(payload.patternId);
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
            newStats.uniqueSoundsList.push(payload.soundId);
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
      const currentUnlocked = { ...newStats.unlockedBadges };
      const currentUnlockedCount = Object.keys(currentUnlocked).length;
      const currentLevel = getLevelForXp(newStats.xp).level;

      const newBadgesList = [];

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
            newBadgesList.push(badge);
          }
        }
      });

      newStats.unlockedBadges = currentUnlocked;
      saveStats(newStats);

      // 3. Queue celebration chime and notifications for each newly unlocked badge
      if (newBadgesList.length > 0) {
        newBadgesList.forEach((b, idx) => {
          notificationQueue.current.push({
            badge: b,
            xpEarned: b.xp + (idx === 0 ? actionXp : 0),
            timestamp: Date.now(),
          });
        });
        showNextNotification();
      }

      return newStats;
    });
  }, [saveStats, showNextNotification]);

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
        syncWithHistory,
      }}
    >
      {children}
    </GamificationContext.Provider>
  );
}

export function useGamification() {
  return useContext(GamificationContext);
}
