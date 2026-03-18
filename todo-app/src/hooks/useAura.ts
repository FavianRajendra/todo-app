'use client';

import { useState, useEffect, useCallback } from 'react';
import { Priority } from '@/src/types/todo';

const AURA_KEY = 'focus-aura';

export const AURA_TIERS = [
  { min: 0,    label: 'no rizz',        emoji: '💀', next: 100  },
  { min: 100,  label: 'mid era',        emoji: '😐', next: 300  },
  { min: 300,  label: 'slay mode',      emoji: '✨', next: 600  },
  { min: 600,  label: 'main character', emoji: '🔥', next: 1000 },
  { min: 1000, label: 'god tier',       emoji: '👑', next: null },
] as const;

export type AuraTier = typeof AURA_TIERS[number];

export const PRIORITY_XP: Record<Priority, number> = {
  urgent: 50,
  high:   30,
  medium: 20,
  low:    10,
};

export function getTier(points: number): AuraTier {
  for (let i = AURA_TIERS.length - 1; i >= 0; i--) {
    if (points >= AURA_TIERS[i].min) return AURA_TIERS[i];
  }
  return AURA_TIERS[0];
}

export function useAura() {
  const [points, setPoints] = useState(0);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(AURA_KEY);
      if (stored) setPoints(parseInt(stored, 10));
    } catch { /* ignore */ }
  }, []);

  const addXP = useCallback((priority: Priority) => {
    setPoints(prev => {
      const next = prev + PRIORITY_XP[priority];
      try { localStorage.setItem(AURA_KEY, String(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  return { points, addXP, tier: getTier(points) };
}

const VIBES = [
  "no cap, you got this 🔥",
  "bestie let's get this bread 💅",
  "slay the day fr fr ✨",
  "ur literally built different 💪",
  "we're so back 🫡",
  "it's giving productivity 💁",
  "not me thriving rn 😌",
  "main character behavior only 👑",
  "the bag is secured 🎒",
  "lowkey in my flow state rn 🌊",
  "you ate that task list 🍽️",
  "it's giving boss energy 💼",
  "real ones finish their todos 🤝",
  "no excuses just vibes 🎯",
  "sigma grindset activated 💯",
];

export function getDailyVibe(): string {
  const day = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  return VIBES[day % VIBES.length];
}
