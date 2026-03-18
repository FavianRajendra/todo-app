'use client';

import { useState, useEffect, useCallback } from 'react';
import { UserProfile } from '@/src/types/user';

const KEY         = 'focus-user';
const SESSION_KEY = 'focus-session';

function encode(password: string): string {
  return btoa(encodeURIComponent('focus:' + password));
}

function read(): UserProfile | null {
  try {
    const s = localStorage.getItem(KEY);
    return s ? JSON.parse(s) : null;
  } catch {
    return null;
  }
}

function write(profile: UserProfile) {
  localStorage.setItem(KEY, JSON.stringify(profile));
}

export function useUser() {
  const [user, setUser]           = useState<UserProfile | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const stored     = read();
    const hasSession = localStorage.getItem(SESSION_KEY) === 'true';
    if (stored && hasSession) {
      setUser(stored);
      setIsLoggedIn(true);
    }
    setIsHydrated(true);
  }, []);

  /** Register a new account (email-based). */
  const createAccount = useCallback((
    name: string,
    email: string,
    password: string,
  ): { ok: boolean; error?: string } => {
    if (!name.trim())    return { ok: false, error: 'Name is required' };
    if (!email.trim())   return { ok: false, error: 'Email is required' };
    if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters' };

    const existing = read();
    if (existing) return { ok: false, error: 'An account already exists on this device. Sign in instead.' };

    const profile: UserProfile = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      username: name.trim(),
      passwordHash: encode(password),
    };
    write(profile);
    localStorage.setItem(SESSION_KEY, 'true');
    setUser(profile);
    setIsLoggedIn(true);
    return { ok: true };
  }, []);

  /** Sign in with email + password. */
  const login = useCallback((
    email: string,
    password: string,
  ): { ok: boolean; error?: string } => {
    const stored = read();
    if (!stored) return { ok: false, error: 'No account found. Please register first.' };

    // Accounts created before the email field was added won't have stored.email.
    // Clear the stale account so the user can register fresh.
    if (!stored.email) {
      localStorage.removeItem('focus-user');
      localStorage.removeItem(SESSION_KEY);
      return { ok: false, error: 'Account data is outdated. Please register again.' };
    }

    if (stored.email.toLowerCase() !== email.trim().toLowerCase()) {
      return { ok: false, error: 'Invalid email or password' };
    }
    if (stored.passwordHash !== encode(password)) {
      return { ok: false, error: 'Invalid email or password' };
    }

    localStorage.setItem(SESSION_KEY, 'true');
    setUser(stored);
    setIsLoggedIn(true);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    setIsLoggedIn(false);
  }, []);

  const updateProfile = useCallback((
    patch: Partial<Pick<UserProfile, 'name' | 'username' | 'avatarUrl' | 'bio'>>,
  ) => {
    setUser(prev => {
      if (!prev) return prev;
      const next = { ...prev, ...patch };
      write(next);
      return next;
    });
  }, []);

  const changePassword = useCallback((
    current: string,
    next: string,
  ): { ok: boolean; error?: string } => {
    const stored = read();
    if (!stored) return { ok: false, error: 'No account found' };
    if (stored.passwordHash !== encode(current)) return { ok: false, error: 'Current password is incorrect' };
    if (next.length < 6) return { ok: false, error: 'New password must be at least 6 characters' };
    const updated = { ...stored, passwordHash: encode(next) };
    write(updated);
    setUser(updated);
    return { ok: true };
  }, []);

  const emailExists = useCallback((email: string): boolean => {
    const stored = read();
    return stored?.email.toLowerCase() === email.trim().toLowerCase();
  }, []);

  /** @deprecated use emailExists */
  const usernameExists = emailExists;

  const resetPassword = useCallback((
    email: string,
    newPassword: string,
  ): { ok: boolean; error?: string } => {
    const stored = read();
    if (!stored || stored.email.toLowerCase() !== email.trim().toLowerCase()) {
      return { ok: false, error: 'No account found with that email' };
    }
    if (newPassword.length < 6) return { ok: false, error: 'Password must be at least 6 characters' };
    const updated = { ...stored, passwordHash: encode(newPassword) };
    write(updated);
    return { ok: true };
  }, []);

  return {
    user,
    isLoggedIn,
    isHydrated,
    createAccount,
    login,
    logout,
    updateProfile,
    changePassword,
    emailExists,
    usernameExists,
    resetPassword,
  };
}
