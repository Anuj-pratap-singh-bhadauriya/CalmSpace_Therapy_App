# 🌿 CalmSpace — Mindfulness & Therapy App

CalmSpace is a modern, full-stack mindfulness and mental wellness web application built with **React, Vite, and Firebase**. Designed to help individuals unwind, reflect, build healthy habits, and manage daily stress through interactive tools and guided reflections.

---

## ✨ Features

- 🔐 **Authentication & Security:** 
  - Email & Password sign-up and sign-in with email format validation.
  - Email verification workflow & password reset recovery.
  - Google Authentication & Instant Guest Demo access.
- 🌙 **Dark Mode:** System-wide dark/light mode toggle with theme persistence in `localStorage`.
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
├── src/
│   ├── components/      # Reusable UI components (TopNavBar, HomeLogo, etc.)
│   ├── context/         # FirebaseContext, DarkModeContext
│   ├── games/           # Mini wellness and grounding games
│   ├── screens/         # Screens (HomeScreen, BreathingScreen, JournalScreen, etc.)
│   ├── styles/          # theme.css & responsive styling
│   ├── utils/           # Constants and API helpers
│   ├── App.jsx          # Root application component
│   └── main.jsx         # Application entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## 📄 License

This project is licensed under the MIT License.
