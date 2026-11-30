import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { analyzeJournalSentiment } from '../services/sentimentService.js';
import { authorizeOwnerOrAdmin } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.resolve(__dirname, '../data/journals.json');

// Helper to read data safely
function readJournals() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify([]));
      return [];
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    console.error('Error reading journals.json:', err);
    return [];
  }
}

// Helper to write data safely
function writeJournals(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing journals.json:', err);
  }
}

/**
 * POST /api/journal/analyze
 * Analyzes journal text and returns psychological sentiment metrics
 */
export async function analyzeJournal(req, res) {
  try {
    const { text, mood } = req.body;
    const cleanText = (text || '').trim();

    if (!cleanText) {
      return res.status(400).json({ error: 'Text is required for analysis.' });
    }

    const moodVal = typeof mood === 'number' ? mood : 3;
    const result = await analyzeJournalSentiment(cleanText, moodVal);

    return res.json({
      success: true,
      ...result
    });
  } catch (err) {
    console.error('Journal analysis error:', err);
    return res.status(500).json({
      error: 'Failed to analyze journal sentiment.',
      details: err.message
    });
  }
}

/**
 * GET /api/journal
 * Fetches all saved journals with optional mood and search filtering
 */
export function getAllJournals(req, res) {
  try {
    const { search, mood } = req.query;
    let entries = readJournals();

    // Filter by mood
    if (mood && mood !== 'ALL') {
      const moodNum = parseInt(mood, 10);
      if (!isNaN(moodNum)) {
        entries = entries.filter(e => e.mood === moodNum);
      }
    }

    // Filter by search keyword
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      entries = entries.filter(e =>
        (e.text && e.text.toLowerCase().includes(q)) ||
        (e.analysis?.sentiment && e.analysis.sentiment.toLowerCase().includes(q)) ||
        (e.analysis?.themes && e.analysis.themes.some(t => t.toLowerCase().includes(q)))
      );
    }

    // Sort newest first
    entries.sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));

    return res.json({
      success: true,
      count: entries.length,
      journals: entries
    });
  } catch (err) {
    console.error('Get journals error:', err);
    return res.status(500).json({ error: 'Failed to retrieve journals.' });
  }
}

/**
 * POST /api/journal
 * Saves a new journal reflection with auto sentiment analysis
 */
export async function createJournal(req, res) {
  try {
    const { text, mood, analysis } = req.body;
    const cleanText = (text || '').trim();

    if (!cleanText) {
      return res.status(400).json({ error: 'Journal text cannot be empty.' });
    }

    const moodVal = typeof mood === 'number' ? mood : 3;

    // Use provided analysis or compute automatically
    let finalAnalysis = analysis;
    if (!finalAnalysis) {
      finalAnalysis = await analyzeJournalSentiment(cleanText, moodVal);
    }

    const newEntry = {
      id: 'journal-' + Date.now(),
      userId: req.user?.id || 'guest',
      userEmail: req.user?.email || null,
      userName: req.user?.name || 'Guest User',
      text: cleanText,
      mood: moodVal,
      date: new Date().toISOString(),
      analysis: finalAnalysis
    };

    const entries = readJournals();
    entries.unshift(newEntry);
    writeJournals(entries);

    return res.status(201).json({
      success: true,
      message: 'Journal reflection saved successfully.',
      journal: newEntry
    });
  } catch (err) {
    console.error('Create journal error:', err);
    return res.status(500).json({ error: 'Failed to save journal reflection.' });
  }
}

/**
 * DELETE /api/journal/:id
 * Deletes a journal reflection by ID with Owner or Admin RBAC Authorization
 */
export function deleteJournal(req, res) {
  try {
    const { id } = req.params;
    let entries = readJournals();
    const entry = entries.find(e => e.id === id);

    if (!entry) {
      return res.status(404).json({ error: 'Journal entry not found.' });
    }

    // RBAC: Check ownership if entry has an associated registered user
    if (entry.userId && entry.userId !== 'guest') {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          error: 'Authentication required to delete a registered user reflection.'
        });
      }
      if (!authorizeOwnerOrAdmin(entry.userId, req.user)) {
        return res.status(403).json({
          success: false,
          error: 'Forbidden: You do not have permission to delete another user\'s reflection.'
        });
      }
    }

    entries = entries.filter(e => e.id !== id);
    writeJournals(entries);

    return res.json({
      success: true,
      message: 'Journal entry deleted successfully.'
    });
  } catch (err) {
    console.error('Delete journal error:', err);
    return res.status(500).json({ error: 'Failed to delete journal entry.' });
  }
}

/**
 * GET /api/journal/admin/overview
 * RBAC Protected (Admin Only): Platform-wide psychological sentiment audit
 */
export function getAdminJournalOverview(req, res) {
  try {
    const entries = readJournals();
    const total = entries.length;

    let totalPositivity = 0;
    const sentimentCounts = {};

    entries.forEach(e => {
      const score = e.analysis?.positivityScore || 50;
      totalPositivity += score;
      const sent = e.analysis?.sentiment || 'Reflective';
      sentimentCounts[sent] = (sentimentCounts[sent] || 0) + 1;
    });

    return res.json({
      success: true,
      adminVerified: req.user.email,
      totalEntries: total,
      averagePlatformPositivity: total > 0 ? +(totalPositivity / total).toFixed(1) : 0,
      sentimentDistribution: sentimentCounts,
      recentEntries: entries.slice(0, 10)
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to generate admin journal overview.' });
  }
}
