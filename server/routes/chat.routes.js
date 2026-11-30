import { Router } from 'express';
import { handleChat, getSuggestedPrompts } from '../controllers/chatController.js';

const router = Router();

// POST /api/chat - Main conversational AI endpoint
router.post('/', handleChat);

// GET /api/chat/prompts - Suggested starter prompts
router.get('/prompts', getSuggestedPrompts);

export default router;
