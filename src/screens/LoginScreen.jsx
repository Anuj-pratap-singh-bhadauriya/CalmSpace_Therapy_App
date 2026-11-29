import React, { useState, useContext } from 'react';
import {
  signInAnonymously,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { FirebaseContext } from '../context/FirebaseContext';
import HomeLogo from '../components/HomeLogo';
import { PAGES } from '../utils/constants';

// ─── Screens inside the modal ───────────────────────────────────────────────
// 'main'   → Sign In / Sign Up tabs
// 'verify' → Email verification waiting screen
// 'forgot' → Forgot password screen

export default function LoginScreen({ setAuthPage, setCurrentPage }) {
  const { auth, loginDemoGuest, loginDemoGoogle } = useContext(FirebaseContext);

  const [screen,  setScreen]  = useState('main');   // 'main' | 'verify' | 'forgot'
  const [tab,     setTab]     = useState('signin');  // 'signin' | 'signup'
  const [error,   setError]   = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0); // seconds

  // Form fields
  const [name,     setName]     = useState('');
  const [email,    setEmail]    = useState('');
  const [pass,     setPass]     = useState('');
  const [showPass, setShowPass] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  // ── helpers ──────────────────────────────────────────────────────────────

  const closeAndGoHome = () => {
    setAuthPage?.(null);
    setCurrentPage?.(PAGES.HOME);
  };

  const isValidEmail = (val) => {
    const t = val.trim();
    const parts = t.split('@');
    if (parts.length !== 2) return false;
    const [local, domain] = parts;
    if (!local || local.includes(' ')) return false;
    if (!domain || domain.startsWith('.') || domain.endsWith('.') || domain.includes('..')) return false;
    const dp = domain.split('.');
    if (dp.length < 2) return false;
    const tld = dp[dp.length - 1];
    if (!/^[a-zA-Z]{2,}$/.test(tld)) return false;
    if (dp.some(p => p.length === 0 || !/^[a-zA-Z0-9-]+$/.test(p))) return false;
    if (!/^[a-zA-Z0-9._%+\-]+$/.test(local)) return false;
    return true;
  };

  const startResendCooldown = (secs = 60) => {
    setResendCooldown(secs);
    const iv = setInterval(() => {
      setResendCooldown(c => {
        if (c <= 1) { clearInterval(iv); return 0; }
        return c - 1;
      });
    }, 1000);
  };

  // ── Email / Password submit ───────────────────────────────────────────────

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!email || !pass)         { setError('Please fill in all fields.'); return; }
    if (!isValidEmail(email))    { setError('Please enter a valid email (e.g. name@gmail.com).'); return; }
    if (pass.length < 6)         { setError('Password must be at least 6 characters.'); return; }
    setLoading(true);
    try {
      if (tab === 'signup') {
        // ── Create account ──
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), pass);
        if (name.trim()) await updateProfile(cred.user, { displayName: name.trim() });
        // Send verification email
        await sendEmailVerification(cred.user);
        startResendCooldown(60);
        setScreen('verify');           // show verification waiting screen
      } else {
        // ── Sign in ──
        const cred = await signInWithEmailAndPassword(auth, email.trim(), pass);
        if (!cred.user.emailVerified) {
          // Account exists but email not verified yet
          await sendEmailVerification(cred.user);
          startResendCooldown(60);
          setScreen('verify');
          return;
        }
        closeAndGoHome();
      }
    } catch (err) {
      const msgs = {
        'auth/email-already-in-use': 'This email is already registered. Try signing in.',
        'auth/user-not-found':       'No account found with this email.',
        'auth/wrong-password':       'Incorrect password. Please try again.',
        'auth/invalid-email':        'Please enter a valid email address.',
        'auth/too-many-requests':    'Too many attempts. Please wait a moment and try again.',
        'auth/invalid-credential':   'Incorrect email or password.',
      };
      setError(msgs[err.code] || err.message);
    } finally {
      setLoading(false);
    }
  };

  // ── Resend verification email ─────────────────────────────────────────────

  const handleResend = async () => {
    if (resendCooldown > 0 || !auth?.currentUser) return;
    setError(''); setSuccess('');
    setLoading(true);
    try {
      await sendEmailVerification(auth.currentUser);
      setSuccess('Verification email sent! Check your inbox (and spam folder).');
      startResendCooldown(60);
    } catch (err) {
      if (err.code === 'auth/too-many-requests') {
        setError('Too many requests. Wait a moment before resending.');
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  // ── Check if verified (after user clicks link) ────────────────────────────

  const handleCheckVerified = async () => {
    setError(''); setLoading(true);
    try {
      await auth.currentUser.reload();          // refresh user data from Firebase
      if (auth.currentUser.emailVerified) {
        setSuccess('Email verified! Welcome to CalmSpace 🌿');
        setTimeout(() => closeAndGoHome(), 800);
      } else {
        setError("Your email isn't verified yet. Please click the link in your inbox.");
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // ── Forgot Password ───────────────────────────────────────────────────────

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!forgotEmail)              { setError('Please enter your email.'); return; }
    if (!isValidEmail(forgotEmail)){ setError('Please enter a valid email address.'); return; }
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, forgotEmail.trim());
      setSuccess(`Password reset email sent to ${forgotEmail}. Check your inbox!`);
      startResendCooldown(60);
    } catch (err) {
      const msgs = {
        'auth/user-not-found':    'No account found with this email.',
        'auth/too-many-requests': 'Too many attempts. Please wait a moment.',
        'auth/invalid-email':     'Please enter a valid email address.',
      };
      setError(msgs[err.code] || err.message);
    } finally {
      setLoading(false);
    }
  };

  // ── Google ────────────────────────────────────────────────────────────────

  const handleGoogle = async () => {
    setError(''); setLoading(true);
    if (auth) {
      try {
        const provider = new GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        await signInWithPopup(auth, provider);
        closeAndGoHome(); return;
      } catch (e) {
        if (e.code === 'auth/popup-closed-by-user') {
          setError('Google sign-in was cancelled.'); setLoading(false); return;
        }
        if (e.code === 'auth/unauthorized-domain') {
          setError('Domain not authorized in Firebase Console.');
          setTimeout(() => { loginDemoGoogle?.(); closeAndGoHome(); }, 1200);
          return;
        }
      }
    }
    loginDemoGoogle?.(); closeAndGoHome(); setLoading(false);
  };

  // ── Guest ─────────────────────────────────────────────────────────────────

  const handleGuest = async () => {
    setError(''); setLoading(true);
    if (auth) {
      try { await signInAnonymously(auth); closeAndGoHome(); return; }
      catch (e) { /* fallback */ }
    }
    loginDemoGuest?.(); closeAndGoHome(); setLoading(false);
  };

  // ── UI helpers ────────────────────────────────────────────────────────────

  const GoogleIcon = () => (
    <svg width="18" height="18" viewBox="0 0 48 48" style={{ marginRight: '8px', verticalAlign: 'middle' }}>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.6 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.5 6.5 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.5 6.5 29.6 4 24 4 16.3 4 9.7 8.4 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.5 0 10.4-2 14.1-5.3l-6.5-5.5C29.6 35.2 26.9 36 24 36c-5.3 0-9.7-3.4-11.3-8.1l-6.6 5.1C9.6 39.5 16.3 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.4 4.3-4.4 5.7l6.5 5.5C41.3 35.9 44 30.3 44 24c0-1.2-.1-2.3-.4-3.5z"/>
    </svg>
  );

  // ════════════════════════════════════════════════════════════════════════════
  //  RENDER
  // ════════════════════════════════════════════════════════════════════════════

  return (
    <div className="auth-modal">
      <div className="auth-card">

        {/* ── Close button ── */}
        <button type="button" className="auth-close"
          onClick={() => { setScreen('main'); setAuthPage?.(null); }}
          aria-label="Close">✕</button>

        {/* ── Logo + heading ── */}
        <div className="auth-card__header">
          <div className="auth-card__logo"><HomeLogo /></div>
          <div>
            <p className="auth-card__eyebrow">
              {screen === 'verify' ? 'One Last Step' : screen === 'forgot' ? 'Recovery' : 'Welcome'}
            </p>
            <h2 className="auth-card__title">
              {screen === 'verify' ? 'Verify Your Email' : screen === 'forgot' ? 'Forgot Password?' : 'Sign in to CalmSpace'}
            </h2>
            <p className="auth-card__sub">
              {screen === 'verify'
                ? `We sent a verification link to ${email}. Click it, then come back here.`
                : screen === 'forgot'
                ? 'Enter your email and we\'ll send a password reset link.'
                : 'Continue where you left off and keep your journey in sync.'}
            </p>
          </div>
        </div>

        {/* ── Alerts ── */}
        {error   && <div className="auth-card__error">⚠️ {error}</div>}
        {success && <div className="auth-card__success">✅ {success}</div>}


        {/* ════════════════════════════════════════
            SCREEN: Email Verification Waiting
            ════════════════════════════════════════ */}
        {screen === 'verify' && (
          <div className="auth-verify">
            <div className="auth-verify__icon">📧</div>
            <p className="auth-verify__hint">
              Didn't get the email? Check your <strong>spam/junk</strong> folder too.
            </p>
            <button
              className="auth-card__button auth-card__button--primary"
              onClick={handleCheckVerified}
              disabled={loading}>
              {loading ? 'Checking…' : '✅ I\'ve Verified My Email'}
            </button>
            <button
              className="auth-card__button auth-card__button--ghost"
              onClick={handleResend}
              disabled={loading || resendCooldown > 0}>
              {resendCooldown > 0
                ? `Resend in ${resendCooldown}s`
                : '📨 Resend Verification Email'}
            </button>
            <button
              className="auth-verify__back"
              onClick={() => { setScreen('main'); setError(''); setSuccess(''); }}>
              ← Back to Sign In
            </button>
          </div>
        )}


        {/* ════════════════════════════════════════
            SCREEN: Forgot Password
            ════════════════════════════════════════ */}
        {screen === 'forgot' && (
          <form className="auth-form" onSubmit={handleForgotPassword} noValidate>
            <div className="auth-field">
              <label className="auth-label">Your Email</label>
              <input
                className="auth-input"
                type="email"
                placeholder="you@example.com"
                value={forgotEmail}
                onChange={e => setForgotEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>
            <button
              type="submit"
              className="auth-card__button auth-card__button--primary"
              disabled={loading || resendCooldown > 0}>
              {loading ? 'Sending…' : resendCooldown > 0 ? `Resend in ${resendCooldown}s` : '📨 Send Reset Link'}
            </button>
            <button
              type="button"
              className="auth-verify__back"
              onClick={() => { setScreen('main'); setError(''); setSuccess(''); }}>
              ← Back to Sign In
            </button>
          </form>
        )}


        {/* ════════════════════════════════════════
            SCREEN: Main (Sign In / Sign Up)
            ════════════════════════════════════════ */}
        {screen === 'main' && (
          <>
            {/* Tabs */}
            <div className="auth-tabs">
              <button
                className={`auth-tab ${tab === 'signin' ? 'auth-tab--active' : ''}`}
                onClick={() => { setTab('signin'); setError(''); setSuccess(''); }}>
                Sign In
              </button>
              <button
                className={`auth-tab ${tab === 'signup' ? 'auth-tab--active' : ''}`}
                onClick={() => { setTab('signup'); setError(''); setSuccess(''); }}>
                Create Account
              </button>
            </div>

            {/* Email / Password form */}
            <form className="auth-form" onSubmit={handleEmailAuth} noValidate>
              {tab === 'signup' && (
                <div className="auth-field">
                  <label className="auth-label">Full Name</label>
                  <input className="auth-input" type="text" placeholder="Your name"
                    value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                </div>
              )}
              <div className="auth-field">
                <label className="auth-label">Email</label>
                <input className="auth-input" type="email" placeholder="you@example.com"
                  value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" required />
              </div>
              <div className="auth-field">
                <label className="auth-label">Password</label>
                <div className="auth-pass-wrap">
                  <input
                    className="auth-input"
                    type={showPass ? 'text' : 'password'}
                    placeholder={tab === 'signup' ? 'Min. 6 characters' : 'Your password'}
                    value={pass}
                    onChange={e => setPass(e.target.value)}
                    autoComplete={tab === 'signup' ? 'new-password' : 'current-password'}
                    required
                  />
                  <button type="button" className="auth-pass-toggle"
                    onClick={() => setShowPass(v => !v)} aria-label="Toggle password">
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              {/* Forgot password link — only on sign in tab */}
              {tab === 'signin' && (
                <button type="button" className="auth-forgot-link"
                  onClick={() => { setScreen('forgot'); setForgotEmail(email); setError(''); setSuccess(''); }}>
                  Forgot password?
                </button>
              )}

              <button type="submit" className="auth-card__button auth-card__button--primary" disabled={loading}>
                {loading ? 'Please wait…' : tab === 'signup' ? '🌿 Create Account' : '🔐 Sign In'}
              </button>
            </form>

            {/* Divider */}
            <div className="auth-divider"><span>or</span></div>

            {/* Social / Guest */}
            <div className="auth-card__actions">
              <button className="auth-card__button auth-card__button--google"
                onClick={handleGoogle} disabled={loading}>
                <GoogleIcon /> Continue with Google
              </button>
              <button className="auth-card__button auth-card__button--ghost"
                onClick={handleGuest} disabled={loading}>
                👤 Continue as Guest
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
