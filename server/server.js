import express from 'express';
import cors from 'cors';
import { config } from './config/env.js';
import { requestLogger } from './middleware/logger.js';
import { notFoundHandler, globalErrorHandler } from './middleware/errorHandler.js';

import chatRoutes from './routes/chat.routes.js';
import journalRoutes from './routes/journal.routes.js';
import moodRoutes from './routes/mood.routes.js';
import wellnessRoutes from './routes/wellness.routes.js';
import authRoutes from './routes/auth.routes.js';

import { getTodayAffirmation, getEmergencyHelplines } from './controllers/wellnessController.js';

const app = express();

// ── Global Middleware ───────────────────────────────────────────────────────
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(requestLogger);

// ── API Documentation Directory (/api) ─────────────────────────────────────
app.get('/api', (req, res) => {
  res.json({
    name: 'CalmSpace Mental Wellness & AI Therapy API',
    version: '2.0.0',
    status: 'online',
    architecture: 'Express.js MVC REST API',
    endpoints: {
      auth: {
        'POST /api/auth/register': 'Register account with bcrypt hashing & JWT generation',
        'POST /api/auth/login': 'Authenticate user credentials & issue JWT session token',
        'GET /api/auth/me': 'Protected route: Retrieve logged in user profile',
        'GET /api/auth/admin/users': 'RBAC Protected: Admin view of all platform users'
      },
      chat: {
        'POST /api/chat': 'CalmBot Conversational AI (Hinglish/English empathetic therapy)',
        'GET /api/chat/prompts': 'Suggested mental health starter prompts'
      },
      journal: {
        'POST /api/journal/analyze': 'Clinical psychology & sentiment scoring',
        'GET /api/journal': 'Get reflections with query filtering (?mood=&search=)',
        'POST /api/journal': 'Create new reflection with auto-analysis',
        'DELETE /api/journal/:id': 'Delete a reflection'
      },
      mood: {
        'POST /api/mood/log': 'Record daily mood check-in with factors',
        'GET /api/mood/logs': 'Get all check-in entries for calendar',
        'GET /api/mood/analytics': 'Streaks, distribution, 7-day trend, top triggers'
      },
      wellness: {
        'GET /api/wellness/affirmations/today': 'Daily rotational mindfulness quote',
        'GET /api/wellness/affirmations': 'Full mindfulness affirmations library',
        'GET /api/wellness/helplines': 'Verified 24/7 national & international crisis lines',
        'GET /api/wellness/breathing-guides': 'Guided breathing exercise parameters'
      },
      system: {
        'GET /api/health': 'Server status, uptime, memory, and Gemini integration health'
      }
    }
  });
});

// ── Mount Modular Routes ───────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/journal', journalRoutes);
app.use('/api/mood', moodRoutes);
app.use('/api/wellness', wellnessRoutes);

// Legacy backward-compatibility endpoints
app.get('/api/affirmations/today', getTodayAffirmation);
app.get('/api/helplines', getEmergencyHelplines);

// ── System Health Check (/api/health) ──────────────────────────────────────
app.get('/api/health', (req, res) => {
  const memoryUsage = process.memoryUsage();
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())}s`,
    service: 'CalmSpace Node.js & Express REST Backend',
    environment: config.nodeEnv,
    gemini: {
      model: config.gemini.model,
      connected: Boolean(config.gemini.apiKey && config.gemini.apiKey !== 'YOUR_GEMINI_API_KEY')
    },
    system: {
      nodeVersion: process.version,
      rssMemoryMB: +(memoryUsage.rss / 1024 / 1024).toFixed(2),
      heapUsedMB: +(memoryUsage.heapUsed / 1024 / 1024).toFixed(2)
    }
  });
});

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, '../dist');

// ── Serve Production Frontend Build ─────────────────────────────────────────
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.use((req, res, next) => {
    if (req.originalUrl.startsWith('/api')) {
      return next();
    }
    if (req.method === 'GET') {
      return res.sendFile(path.join(distPath, 'index.html'));
    }
    next();
  });
}

// ── 404 & Global Error Handling ─────────────────────────────────────────────
app.use(notFoundHandler);
app.use(globalErrorHandler);

// ── Start Server ────────────────────────────────────────────────────────────
const server = app.listen(config.port, () => {
  console.log('====================================================');
  console.log(`🌿 CalmSpace REST API running at http://localhost:${config.port}`);
  console.log(`📡 API Directory:        http://localhost:${config.port}/api`);
  console.log(`💚 Health Check:          http://localhost:${config.port}/api/health`);
  console.log(`🤖 AI Engine:             ${config.gemini.model}`);
  console.log('====================================================');
});

export default app;
