import { Router } from 'express';
import {
  saveMoodLog,
  getMoodLogs,
  getMoodAnalytics
} from '../controllers/moodController.js';
import { validateMoodLog } from '../middleware/validator.js';
import { verifyToken, optionalAuth, requireRole } from '../middleware/auth.js';

const router = Router();

// POST /api/mood/log - Save or update daily mood (associates user if authenticated)
router.post('/log', optionalAuth, validateMoodLog, saveMoodLog);

// GET /api/mood/logs - Get all calendar entries
router.get('/logs', getMoodLogs);

// GET /api/mood/analytics - Get streak, weekly trend, factor correlation
router.get('/analytics', getMoodAnalytics);

// GET /api/mood/admin/overview - RBAC Protected: Admin view of analytics
router.get('/admin/overview', verifyToken, requireRole('admin'), getMoodAnalytics);

export default router;
