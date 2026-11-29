import React, { createContext, useContext, useEffect, useState } from 'react';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Named export required by your screens:
export const FirebaseContext = createContext({
  auth: null,
  db: null,
  user: null,
  setUser: () => {},
  loading: true,
  loginDemoGuest: () => {},
  loginDemoGoogle: () => {},
  logoutDemo: () => {}
});

// ✅ Anuj ka apna Firebase project (CalmSpace-App)
const firebaseConfig = {
  apiKey:            "AIzaSyDDSdd8S8bgV81SVdo_gZBShHqFijns0tI",
  authDomain:        "calmspace-app-c1cbb.firebaseapp.com",
  projectId:         "calmspace-app-c1cbb",
  storageBucket:     "calmspace-app-c1cbb.firebasestorage.app",
  messagingSenderId: "1066453503101",
  appId:             "1:1066453503101:web:3742d027c66ac709ed3514",
  measurementId:     "G-22N4HVH48V"
};

let app = null;
if (getApps().length > 0) {
  app = getApps()[0];
} else {
  try {
    app = initializeApp(firebaseConfig);
  } catch (e) {
    console.warn('Firebase init error', e);
  }
}

const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;

export function FirebaseProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('calmspace_demo_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (u) {
        setUser(u);
      } else {
        try {
          const saved = localStorage.getItem('calmspace_demo_user');
          setUser(saved ? JSON.parse(saved) : null);
        } catch {
          setUser(null);
        }
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const loginDemoGuest = () => {
    const guestUser = {
      uid: 'guest-' + Date.now(),
      displayName: 'Guest User',
      email: 'guest@calmspace.app',
      isAnonymous: true,
      photoURL: null
    };
    try {
      localStorage.setItem('calmspace_demo_user', JSON.stringify(guestUser));
    } catch (e) {
      console.warn('Storage error', e);
    }
    setUser(guestUser);
    return guestUser;
  };

  const loginDemoGoogle = () => {
    const demoGoogleUser = {
      uid: 'user-anuj-' + Date.now(),
      displayName: 'Anuj Pratap Singh',
      email: 'anuj@calmspace.app',
      isAnonymous: false,
      photoURL: null
    };
    try {
      localStorage.setItem('calmspace_demo_user', JSON.stringify(demoGoogleUser));
    } catch (e) {
      console.warn('Storage error', e);
    }
    setUser(demoGoogleUser);
    return demoGoogleUser;
  };

  const logoutDemo = () => {
    try {
      localStorage.removeItem('calmspace_demo_user');
    } catch (e) {
      console.warn('Storage error', e);
    }
    setUser(null);
  };

  return (
    <FirebaseContext.Provider value={{ auth, db, user, setUser, loading, loginDemoGuest, loginDemoGoogle, logoutDemo }}>
      {children}
    </FirebaseContext.Provider>
  );
}

export function useFirebase() {
  return useContext(FirebaseContext);
}
