import { Router } from 'express';
import {
  analyzeJournal,
  getAllJournals,
  createJournal,
  deleteJournal,
  getAdminJournalOverview
} from '../controllers/journalController.js';
import { validateJournal } from '../middleware/validator.js';
import { verifyToken, optionalAuth, requireRole } from '../middleware/auth.js';

const router = Router();

// POST /api/journal/analyze - Psychological sentiment analysis
router.post('/analyze', validateJournal, analyzeJournal);

// GET /api/journal - Get all journals (with query ?mood=&search=)
router.get('/', getAllJournals);

// POST /api/journal - Create new journal reflection (associates user if authenticated)
router.post('/', optionalAuth, validateJournal, createJournal);

// DELETE /api/journal/:id - Delete journal by id (Authorized to owner or admin)
router.delete('/:id', optionalAuth, deleteJournal);

// GET /api/journal/admin/overview - RBAC Protected: Admin view of all sentiment logs
router.get('/admin/overview', verifyToken, requireRole('admin'), getAdminJournalOverview);

export default router;
