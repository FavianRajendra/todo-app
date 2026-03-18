'use client';

import { useState, useEffect, useCallback } from 'react';
import { UserProfile } from '@/src/types/user';

const KEY = 'focus-user';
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
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const stored = read();
    const hasSession = localStorage.getItem(SESSION_KEY) === 'true';
    if (stored && hasSession) {
      setUser(stored);
      setIsLoggedIn(true);
    }
    setIsHydrated(true);
  }, []);

  const createAccount = useCallback((username: string, password: string): { ok: boolean; error?: string } => {
    if (!username.trim()) return { ok: false, error: 'Username is required' };
    if (password.length < 4) return { ok: false, error: 'Password must be at least 4 characters' };
    const existing = read();
    if (existing) return { ok: false, error: 'An account already exists on this device. Sign in instead.' };
    const profile: UserProfile = { username: username.trim(), passwordHash: encode(password) };
    write(profile);
    localStorage.setItem(SESSION_KEY, 'true');
    setUser(profile);
    setIsLoggedIn(true);
    return { ok: true };
  }, []);

  const login = useCallback((username: string, password: string): { ok: boolean; error?: string } => {
    const stored = read();
    if (!stored) return { ok: false, error: 'No account found. Create one instead.' };
    if (
      stored.username.toLowerCase() !== username.trim().toLowerCase() ||
      stored.passwordHash !== encode(password)
    ) {
      return { ok: false, error: 'Invalid username or password' };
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

  const updateProfile = useCallback((patch: Partial<Pick<UserProfile, 'username' | 'avatarUrl' | 'bio'>>) => {
    setUser(prev => {
      if (!prev) return prev;
      const next = { ...prev, ...patch };
      write(next);
      return next;
    });
  }, []);

  const changePassword = useCallback((current: string, next: string): { ok: boolean; error?: string } => {
    const stored = read();
    if (!stored) return { ok: false, error: 'No account found' };
    if (stored.passwordHash !== encode(current)) return { ok: false, error: 'Current password is incorrect' };
    if (next.length < 4) return { ok: false, error: 'New password must be at least 4 characters' };
    const updated = { ...stored, passwordHash: encode(next) };
    write(updated);
    setUser(updated);
    return { ok: true };
  }, []);

  const usernameExists = useCallback((username: string): boolean => {
    const stored = read();
    return stored?.username.toLowerCase() === username.trim().toLowerCase();
  }, []);

  const resetPassword = useCallback((username: string, newPassword: string): { ok: boolean; error?: string } => {
    const stored = read();
    if (!stored || stored.username.toLowerCase() !== username.trim().toLowerCase()) {
      return { ok: false, error: 'No account found with that username' };
    }
    if (newPassword.length < 4) return { ok: false, error: 'Password must be at least 4 characters' };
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
    usernameExists,
    resetPassword,
  };
}
