# 🌿 CalmSpace — Full-Stack Mindfulness & Therapy Web App

[![Live Demo](https://img.shields.io/badge/Live_Demo-calmspace--therapy--app.onrender.com-brightgreen?style=for-the-badge&logo=render)](https://calmspace-therapy-app.onrender.com)
[![REST API](https://img.shields.io/badge/REST_API-Live_Endpoints-blue?style=for-the-badge&logo=fastapi)](https://calmspace-therapy-app.onrender.com/api)
[![Status](https://img.shields.io/badge/Status-Online_24%2F7-emerald?style=for-the-badge)](https://calmspace-therapy-app.onrender.com/api/health)

> 🚀 **Live Production Web Application:** **[https://calmspace-therapy-app.onrender.com](https://calmspace-therapy-app.onrender.com)**  
> 📡 **Interactive REST API Directory:** **[https://calmspace-therapy-app.onrender.com/api](https://calmspace-therapy-app.onrender.com/api)**  
> 💚 **Live Server Health & AI Check:** **[https://calmspace-therapy-app.onrender.com/api/health](https://calmspace-therapy-app.onrender.com/api/health)**

CalmSpace is a modern, full-stack mindfulness and mental wellness web application built with **React, Vite, Node.js, Express, and Firebase**. Designed to help individuals unwind, reflect, build healthy habits, and manage daily stress through interactive tools, AI support, and guided reflections.

---

## 🚀 Full-Stack Architecture & Backend REST APIs

CalmSpace features a robust, modular **Node.js & Express.js MVC REST API** (`server/server.js`) running alongside the React & Vite frontend:

### 📡 API Endpoints Directory

| Category | Endpoint | Method | Description |
|---|---|---|---|
| **Authentication** | `/api/auth/register` | `POST` | Register new user with input validation, bcrypt password hashing & JWT generation. |
| **Authentication** | `/api/auth/login` | `POST` | Authenticate credentials and issue 7-day secure JWT session Bearer token. |
| **Authentication** | `/api/auth/me` | `GET` | Protected Route: Fetch currently authenticated user profile via Bearer token. |
| **Authorization** | `/api/auth/admin/users` | `GET` | RBAC Protected: Admin-only access to view platform user directory. |
| **AI Therapy** | `/api/chat` | `POST` | Conversational CalmBot powered by Gemini 3.5 Flash Lite with multi-lingual Hinglish/English support and offline fallback. |
| **AI Therapy** | `/api/chat/prompts` | `GET` | Curated therapeutic prompt starters for quick reflection. |
| **Journaling** | `/api/journal/analyze` | `POST` | Clinical psychological sentiment analysis (Positivity score %, emotional tone, themes, insights). |
| **Journaling** | `/api/journal` | `GET` | Retrieve saved journal reflections with mood and keyword search filtering. |
| **Journaling** | `/api/journal` | `POST` | Save reflection with auto-generated sentiment analysis and file persistence. |
| **Journaling** | `/api/journal/:id` | `DELETE` | Delete reflection by unique ID. |
| **Mood Tracker** | `/api/mood/log` | `POST` | Record daily mood check-in with factors (sleep, work, meditation, etc.). |
| **Mood Tracker** | `/api/mood/logs` | `GET` | Retrieve all check-ins for the monthly interactive calendar. |
| **Mood Tracker** | `/api/mood/analytics` | `GET` | Calculate current streak, longest streak, 7-day trend, and top positive/stress factors. |
| **Wellness** | `/api/wellness/affirmations/today` | `GET` | Rotational daily mindfulness affirmation based on calendar day. |
| **Wellness** | `/api/wellness/helplines` | `GET` | Verified 24/7 crisis numbers (Tele-MANAS 14416, KIRAN, AASRA, International). |
| **Wellness** | `/api/wellness/breathing-guides` | `GET` | Breathwork timing configs (Box, 4-7-8, Deep Calm, Energizing). |
| **System** | `/api/health` | `GET` | Live uptime, memory usage, and Gemini integration health check. |
| **System** | `/api` | `GET` | Self-documenting interactive REST API directory. |

---

## 🛠️ Quick Setup & 1-Command Startup

### 1. Clone the Repository
```bash
git clone https://github.com/Anuj-pratap-singh-bhadauriya/CalmSpace_Therapy_App.git
cd CalmSpace_Therapy_App
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Frontend + Backend (1-Command)
```bash
# Runs both Node.js API (Port 3000) and React Vite (Port 5170) concurrently:
npm run dev:all

# OR simply double click on Windows:
start.bat
```
- Frontend UI: **[http://localhost:5170](http://localhost:5170)**
- Backend REST API: **[http://localhost:3000/api](http://localhost:3000/api)**
- Server Health Check: **[http://localhost:3000/api/health](http://localhost:3000/api/health)**

- 🔐 **Authentication & Security:** 
  - Email & Password sign-up and sign-in with email format validation.
  - Email verification workflow & password reset recovery.
  - Google Authentication & Instant Guest Demo access.
- 🌙 **Dark Mode:** System-wide dark/light mode toggle with theme persistence in `localStorage`.
- 📊 **Daily Mood Tracker & Calendar:**
  - 5-tier mood scale with emojis (Radiant, Good, Okay, Down, Stressed).
  - Influencing factors selector (Work, Sleep, Family, Health, Exercise, etc.) & daily reflection note.
  - Interactive monthly calendar showing mood history, check-in badges, and day inspector.
  - Streak tracking, monthly average wellness score, and mood distribution analytics.
- 🫁 **Breathing Timer:**
  - 4 scientific techniques: *Box Breathing*, *4-7-8 Breathing*, *Calm Breathing*, and *Energizing Breath*.
  - Smooth animated expanding/contracting breathing circle with SVG progress ring.
  - Customizable session timers (2m, 5m, 10m, 20m) and cycle tracking.
- 📝 **Mindful Journal:** Structured reflection journal with mood tagging and Firestore cloud persistence.
- 🎯 **Goal Tracker:** Goal setting and daily routine habit tracker with interactive progress bars.
- 🤖 **CalmBot:** AI-powered wellness chat companion for mindfulness guidance and active listening.
- 🎮 **Wellness Mini-Games:** Interactive grounding games including *Thought Match*, *Follow The Friend*, *Gratitude Garden*, and more.
- 👥 **Community Wall:** Supportive community feed to share positive affirmations and encouragement.

---

## 👥 Team & Contributors

| Role | Contributor | GitHub Profile |
|---|---|---|
| 👑 **Project Lead & Developer** | **Anuj Pratap Singh Bhadauriya** | [@Anuj-pratap-singh-bhadauriya](https://github.com/Anuj-pratap-singh-bhadauriya) |
| 🤝 **Contributor** | **Hariom Pandey** | [@hariom-pandeyy](https://github.com/hariom-pandeyy) |
| 🤝 **Contributor** | **Hariom Patidar** | [@hariom-patidar-aps](https://github.com/hariom-patidar-aps) |

---

## 🛠️ Quick Setup & Installation

### 1. Clone the Repository
```bash
git clone https://github.com/Anuj-pratap-singh-bhadauriya/CalmSpace_Therapy_App.git
cd CalmSpace_Therapy_App
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```
Open **[http://localhost:5173/](http://localhost:5173/)** (or the port displayed in your terminal) in your browser.

---

## 📁 Project Structure

```
CalmSpace_Therapy_App/
├── server/              # Node.js & Express.js REST API Backend
│   ├── config/          # Environment & Gemini AI config
│   ├── controllers/     # Chat, Journal, Mood, Wellness controllers
│   ├── data/            # File-based JSON persistent data store
│   ├── middleware/      # Request logger & global error handlers
│   ├── routes/          # Modular API routes (/api/chat, /api/mood, etc.)
│   ├── services/        # Gemini 3.5 Flash Lite & Sentiment NLP engines
│   └── server.js        # Main Express application entry point
├── src/                 # React & Vite Frontend
│   ├── components/      # Reusable UI components (TopNavBar, HomeLogo, etc.)
│   ├── context/         # FirebaseContext, DarkModeContext
│   ├── games/           # Mini wellness and grounding games
│   ├── screens/         # Screens (HomeScreen, BreathingScreen, JournalScreen, etc.)
│   ├── styles/          # theme.css & responsive styling
│   ├── utils/           # SentimentEngine, Constants and API helpers
│   ├── App.jsx          # Root application component
│   └── main.jsx         # Application entry point
├── .env                 # API Keys & Port configurations
├── start.bat            # 1-Click Windows startup launcher
├── index.html
├── package.json
└── vite.config.js
```

---

## 📄 License

This project is licensed under the MIT License.
