import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { createAccount, getCurrentUser, setAuthToken, signIn } from '../utils/api.js';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    let active = true;
    let hasToken = false;
    try { hasToken = Boolean(window.localStorage.getItem('trendora-auth-token')); } catch { /* sign-in will still work for this tab */ }
    if (!hasToken) {
      setAuthReady(true);
      return () => { active = false; };
    }
    getCurrentUser()
      .then(({ user: profile }) => { if (active) setUser(profile); })
      .catch(() => { if (active) { setAuthToken(null); setUser(null); } })
      .finally(() => { if (active) setAuthReady(true); });
    return () => { active = false; };
  }, []);

  const login = useCallback(async ({ email, password }) => {
    const normalizedEmail = String(email ?? '').trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) return { ok: false, message: 'Enter a valid email address.' };
    if (String(password ?? '').length < 8) return { ok: false, message: 'Use a password with at least 8 characters.' };
    try {
      const result = await signIn({ email: normalizedEmail, password });
      setAuthToken(result.token);
      setUser(result.user);
      setAuthReady(true);
      return { ok: true, user: result.user };
    } catch (error) {
      return { ok: false, message: error.message };
    }
  }, []);

  const signup = useCallback(async ({ name, email, password, confirmPassword }) => {
    const normalizedName = String(name ?? '').trim();
    if (normalizedName.length < 2) return { ok: false, message: 'Enter your name.' };
    if (password !== confirmPassword) return { ok: false, message: 'Your passwords do not match.' };
    if (String(password ?? '').length < 8) return { ok: false, message: 'Use a password with at least 8 characters.' };
    try {
      const result = await createAccount({ name: normalizedName, email: String(email ?? '').trim().toLowerCase(), password });
      setAuthToken(result.token);
      setUser(result.user);
      setAuthReady(true);
      return { ok: true, user: result.user };
    } catch (error) {
      return { ok: false, message: error.message };
    }
  }, []);

  const logout = useCallback(() => {
    setAuthToken(null);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, authReady, isAuthenticated: Boolean(user), login, signup, logout }), [user, authReady, login, signup, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
