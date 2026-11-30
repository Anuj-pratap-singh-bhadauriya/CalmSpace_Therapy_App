import { Router } from 'express';
import {
  register,
  login,
  getMe,
  getAdminUsersList
} from '../controllers/authController.js';
import { validateRegister, validateLogin } from '../middleware/validator.js';
import { verifyToken, requireRole } from '../middleware/auth.js';

const router = Router();

// POST /api/auth/register - Register with validation & return JWT
router.post('/register', validateRegister, register);

// POST /api/auth/login - Login with validation & return JWT
router.post('/login', validateLogin, login);

// GET /api/auth/me - Protected route: Get current user profile
router.get('/me', verifyToken, getMe);

// GET /api/auth/admin/users - RBAC Protected: Admin-only access
router.get('/admin/users', verifyToken, requireRole('admin'), getAdminUsersList);

export default router;
