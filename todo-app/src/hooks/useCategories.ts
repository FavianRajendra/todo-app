'use client';

import { useState, useEffect, useCallback } from 'react';

export interface CategoryInfo {
  id: string;
  label: string;
  emoji: string;
  colorClass: string;
  isBuiltIn: boolean;
}

export const BUILT_IN_IDS = ['work', 'personal', 'health', 'finance', 'learning', 'other'] as const;

const BUILT_IN_DEFAULTS: Record<string, Omit<CategoryInfo, 'id' | 'isBuiltIn'>> = {
  work:     { label: 'Work',     emoji: '💼', colorClass: 'bg-indigo-100 text-indigo-700' },
  personal: { label: 'Personal', emoji: '🌸', colorClass: 'bg-purple-100 text-purple-700' },
  health:   { label: 'Health',   emoji: '💪', colorClass: 'bg-green-100 text-green-700'   },
  finance:  { label: 'Finance',  emoji: '💰', colorClass: 'bg-emerald-100 text-emerald-700' },
  learning: { label: 'Learning', emoji: '📚', colorClass: 'bg-amber-100 text-amber-700'   },
  other:    { label: 'Other',    emoji: '🎯', colorClass: 'bg-gray-100 text-gray-500'     },
};

export const COLOR_OPTIONS = [
  { colorClass: 'bg-rose-100 text-rose-700',    hex: '#fecdd3' },
  { colorClass: 'bg-orange-100 text-orange-700', hex: '#fed7aa' },
  { colorClass: 'bg-amber-100 text-amber-700',   hex: '#fde68a' },
  { colorClass: 'bg-lime-100 text-lime-700',     hex: '#d9f99d' },
  { colorClass: 'bg-teal-100 text-teal-700',     hex: '#99f6e4' },
  { colorClass: 'bg-sky-100 text-sky-700',       hex: '#bae6fd' },
  { colorClass: 'bg-violet-100 text-violet-700', hex: '#ddd6fe' },
  { colorClass: 'bg-fuchsia-100 text-fuchsia-700', hex: '#f5d0fe' },
  { colorClass: 'bg-pink-100 text-pink-700',     hex: '#fce7f3' },
  { colorClass: 'bg-slate-100 text-slate-600',   hex: '#e2e8f0' },
];

interface StoredData {
  overrides: Record<string, { label?: string; emoji?: string }>;
  custom: Array<{ id: string; label: string; emoji: string; colorClass: string }>;
}

const KEY = 'focus-categories';

function readStorage(): StoredData {
  try {
    const s = localStorage.getItem(KEY);
    return s ? JSON.parse(s) : { overrides: {}, custom: [] };
  } catch {
    return { overrides: {}, custom: [] };
  }
}

function writeStorage(data: StoredData) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function useCategories() {
  const [overrides, setOverrides] = useState<StoredData['overrides']>({});
  const [custom, setCustom] = useState<StoredData['custom']>([]);

  useEffect(() => {
    const data = readStorage();
    setOverrides(data.overrides);
    setCustom(data.custom);
  }, []);

  const getCategoryConfig = useCallback((id: string): CategoryInfo => {
    if (BUILT_IN_IDS.includes(id as typeof BUILT_IN_IDS[number])) {
      const base = BUILT_IN_DEFAULTS[id];
      const override = overrides[id] ?? {};
      return { id, isBuiltIn: true, ...base, ...override };
    }
    const found = custom.find(c => c.id === id);
    return found
      ? { ...found, isBuiltIn: false }
      : { id, label: id, emoji: '🏷️', colorClass: 'bg-gray-100 text-gray-500', isBuiltIn: false };
  }, [overrides, custom]);

  const allCategories: CategoryInfo[] = [
    ...BUILT_IN_IDS.map(id => getCategoryConfig(id)),
    ...custom.map(c => ({ ...c, isBuiltIn: false as const })),
  ];

  const updateBuiltIn = useCallback((id: string, patch: { label?: string; emoji?: string }) => {
    setOverrides(prev => {
      const next = { ...prev, [id]: { ...prev[id], ...patch } };
      const data = readStorage();
      writeStorage({ ...data, overrides: next });
      return next;
    });
  }, []);

  const resetBuiltIn = useCallback((id: string) => {
    setOverrides(prev => {
      const { [id]: _, ...next } = prev;
      const data = readStorage();
      writeStorage({ ...data, overrides: next });
      return next;
    });
  }, []);

  const addCustom = useCallback((label: string, emoji: string, colorClass: string): string => {
    const id = 'custom_' + Math.random().toString(36).slice(2, 8);
    const newCat = { id, label, emoji, colorClass };
    setCustom(prev => {
      const next = [...prev, newCat];
      const data = readStorage();
      writeStorage({ ...data, custom: next });
      return next;
    });
    return id;
  }, []);

  const updateCustom = useCallback((id: string, patch: { label?: string; emoji?: string; colorClass?: string }) => {
    setCustom(prev => {
      const next = prev.map(c => c.id === id ? { ...c, ...patch } : c);
      const data = readStorage();
      writeStorage({ ...data, custom: next });
      return next;
    });
  }, []);

  const deleteCustom = useCallback((id: string) => {
    setCustom(prev => {
      const next = prev.filter(c => c.id !== id);
      const data = readStorage();
      writeStorage({ ...data, custom: next });
      return next;
    });
  }, []);

  return {
    allCategories,
    getCategoryConfig,
    updateBuiltIn,
    resetBuiltIn,
    addCustom,
    updateCustom,
    deleteCustom,
  };
}
