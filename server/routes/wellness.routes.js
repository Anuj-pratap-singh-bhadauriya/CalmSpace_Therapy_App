import { Router } from 'express';
import {
  getTodayAffirmation,
  getAllAffirmations,
  getEmergencyHelplines,
  getBreathingGuides
} from '../controllers/wellnessController.js';

const router = Router();

// GET /api/wellness/affirmations/today
router.get('/affirmations/today', getTodayAffirmation);

// GET /api/wellness/affirmations
router.get('/affirmations', getAllAffirmations);

// GET /api/wellness/helplines
router.get('/helplines', getEmergencyHelplines);

// GET /api/wellness/breathing-guides
router.get('/breathing-guides', getBreathingGuides);

export default router;
