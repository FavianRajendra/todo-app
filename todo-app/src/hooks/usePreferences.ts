'use client';

import { useState, useEffect, useCallback } from 'react';
import { UserPreferences, CardVariant, DEFAULT_PREFERENCES } from '@/src/types/preferences';

const KEY = 'focus-preferences';

export function usePreferences() {
  const [preferences, setPreferences] = useState<UserPreferences>(DEFAULT_PREFERENCES);

  useEffect(() => {
    try {
      const s = localStorage.getItem(KEY);
      if (s) setPreferences({ ...DEFAULT_PREFERENCES, ...JSON.parse(s) });
    } catch {}
  }, []);

  const persist = (next: UserPreferences) => {
    setPreferences(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const setCardVariant = useCallback((cardVariant: CardVariant) => {
    setPreferences(prev => {
      const next = { ...prev, cardVariant };
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const setBadgeSize = useCallback((badgeSize: 'sm' | 'md') => {
    setPreferences(prev => {
      const next = { ...prev, badgeSize };
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { preferences, setCardVariant, setBadgeSize };
}
