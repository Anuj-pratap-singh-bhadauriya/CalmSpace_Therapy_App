import React, { useState } from 'react';
import { FirebaseProvider } from './context/FirebaseContext';
import { DarkModeProvider, useDarkMode } from './context/DarkModeContext';
import { BrowserRouter as Router } from 'react-router-dom';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import JournalScreen from './screens/JournalScreen';
import GoalTrackerScreen from './screens/GoalTrackerScreen';
import CommunityScreen from './screens/CommunityScreen';
import ChatbotScreen from './screens/ChatbotScreen';
import GamesScreen from './screens/GamesScreen';
import BreathingScreen from './screens/BreathingScreen';
import MoodTrackerScreen from './screens/MoodTrackerScreen';
import AchievementsScreen from './screens/AchievementsScreen';
import TopNavBar from './components/TopNavBar';
import SoundscapePlayer from './components/SoundscapePlayer';
import AchievementToast from './components/AchievementToast';
import { GamificationProvider } from './context/GamificationContext';
import { PAGES } from './utils/constants';

function AppInner() {
  const [currentPage, setCurrentPage] = useState(PAGES.HOME);
  const [authPage, setAuthPage] = useState(null);
  const { darkMode, toggleDark } = useDarkMode();

  return (
    <Router>
      <div className="app-root">
        <TopNavBar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          setAuthPage={setAuthPage}
          darkMode={darkMode}
          toggleDark={toggleDark}
        />

        <main className={`pb-24 pt-6${darkMode ? ' dark-main' : ''}`}>
          {currentPage === PAGES.HOME         && <HomeScreen         setCurrentPage={setCurrentPage} />}
          {currentPage === PAGES.MOOD         && <MoodTrackerScreen />}
          {currentPage === PAGES.JOURNAL      && <JournalScreen />}
          {currentPage === PAGES.ACHIEVEMENTS && <AchievementsScreen setCurrentPage={setCurrentPage} />}
          {currentPage === PAGES.GOALS        && <GoalTrackerScreen />}
          {currentPage === PAGES.GAMES        && <GamesScreen />}
          {currentPage === PAGES.COMMUNITY    && <CommunityScreen />}
          {currentPage === PAGES.CHAT         && <ChatbotScreen />}
          {currentPage === PAGES.BREATHE      && <BreathingScreen />}
        </main>

        {authPage === 'login' && (
          <LoginScreen setAuthPage={setAuthPage} setCurrentPage={setCurrentPage} />
        )}

        <AchievementToast setCurrentPage={setCurrentPage} />
        <SoundscapePlayer />
      </div>
    </Router>
  );
}

function App() {
  return (
    <DarkModeProvider>
      <FirebaseProvider>
        <GamificationProvider>
          <AppInner />
        </GamificationProvider>
      </FirebaseProvider>
    </DarkModeProvider>
  );
}

export default App;
