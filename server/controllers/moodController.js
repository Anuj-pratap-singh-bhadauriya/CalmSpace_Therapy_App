import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.resolve(__dirname, '../data/moods.json');

function readMoods() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify({}));
      return {};
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw || '{}');
  } catch (err) {
    console.error('Error reading moods.json:', err);
    return {};
  }
}

function writeMoods(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing moods.json:', err);
  }
}

/**
 * POST /api/mood/log
 * Logs or updates a daily mood check-in
 */
export function saveMoodLog(req, res) {
  try {
    const { date, mood, factors, note } = req.body;
    const targetDate = date || new Date().toISOString().split('T')[0];

    if (!mood || typeof mood !== 'number') {
      return res.status(400).json({ error: 'Valid mood value (1 to 5) is required.' });
    }

    const moods = readMoods();
    moods[targetDate] = {
      mood: Math.max(1, Math.min(5, Math.round(mood))),
      factors: Array.isArray(factors) ? factors : [],
      note: (note || '').trim(),
      updatedAt: new Date().toISOString()
    };

    writeMoods(moods);

    return res.status(200).json({
      success: true,
      message: 'Mood check-in recorded successfully.',
      date: targetDate,
      entry: moods[targetDate]
    });
  } catch (err) {
    console.error('Save mood error:', err);
    return res.status(500).json({ error: 'Failed to record mood check-in.' });
  }
}

/**
 * GET /api/mood/logs
 * Returns all mood check-ins mapped by ISO date key
 */
export function getMoodLogs(req, res) {
  try {
    const moods = readMoods();
    return res.json({
      success: true,
      count: Object.keys(moods).length,
      logs: moods
    });
  } catch (err) {
    console.error('Get moods error:', err);
    return res.status(500).json({ error: 'Failed to fetch mood logs.' });
  }
}

/**
 * GET /api/mood/analytics
 * Computes deep psychological trends, streaks, and factor correlation
 */
export function getMoodAnalytics(req, res) {
  try {
    const moods = readMoods();
    const dates = Object.keys(moods).sort();
    const totalCheckins = dates.length;

    if (totalCheckins === 0) {
      return res.json({
        totalCheckins: 0,
        currentStreak: 0,
        longestStreak: 0,
        averageMood: 3,
        distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
        weeklyTrend: [],
        topFactors: []
      });
    }

    // 1. Mood Level Distribution
    const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let totalScore = 0;
    const factorCounts = {};

    dates.forEach(d => {
      const entry = moods[d];
      const m = entry.mood || 3;
      distribution[m] = (distribution[m] || 0) + 1;
      totalScore += m;

      if (entry.factors && Array.isArray(entry.factors)) {
        entry.factors.forEach(f => {
          factorCounts[f] = (factorCounts[f] || 0) + 1;
        });
      }
    });

    const averageMood = +(totalScore / totalCheckins).toFixed(1);

    // 2. Streak Calculations
    const sortedDateObjs = dates.map(d => new Date(d)).sort((a, b) => b - a); // newest first
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let currentStreak = 0;
    let checkDate = new Date(today);

    // Check if logged today or yesterday
    const latestLogged = sortedDateObjs[0];
    const diffDaysFromToday = Math.round((today - latestLogged) / (1000 * 60 * 60 * 24));

    if (diffDaysFromToday <= 1) {
      currentStreak = 1;
      let prevDate = new Date(latestLogged);

      for (let i = 1; i < sortedDateObjs.length; i++) {
        const curr = sortedDateObjs[i];
        const gap = Math.round((prevDate - curr) / (1000 * 60 * 60 * 24));
        if (gap === 1) {
          currentStreak++;
          prevDate = curr;
        } else if (gap === 0) {
          continue; // duplicate day, ignore
        } else {
          break;
        }
      }
    }

    // Longest Streak
    let longestStreak = currentStreak;
    let tempStreak = 1;
    for (let i = 1; i < sortedDateObjs.length; i++) {
      const gap = Math.round((sortedDateObjs[i - 1] - sortedDateObjs[i]) / (1000 * 60 * 60 * 24));
      if (gap === 1) {
        tempStreak++;
        if (tempStreak > longestStreak) longestStreak = tempStreak;
      } else if (gap > 1) {
        tempStreak = 1;
      }
    }

    // 3. Weekly Trend (Last 7 days)
    const weeklyTrend = [];
    for (let i = 6; i >= 0; i--) {
      const target = new Date(today);
      target.setDate(today.getDate() - i);
      const iso = target.toISOString().split('T')[0];
      const dayLabel = target.toLocaleDateString('en-US', { weekday: 'short' });
      weeklyTrend.push({
        date: iso,
        day: dayLabel,
        mood: moods[iso]?.mood || null
      });
    }

    // 4. Top Factors ranked
    const topFactors = Object.entries(factorCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return res.json({
      success: true,
      totalCheckins,
      currentStreak,
      longestStreak: Math.max(longestStreak, currentStreak),
      averageMood,
      distribution,
      weeklyTrend,
      topFactors
    });
  } catch (err) {
    console.error('Mood analytics error:', err);
    return res.status(500).json({ error: 'Failed to compute mood analytics.' });
  }
}
