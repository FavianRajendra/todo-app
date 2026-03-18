export type Priority = 'urgent' | 'high' | 'medium' | 'low';
export type Category = 'work' | 'personal' | 'health' | 'finance' | 'learning' | 'other';

export interface Todo {
  id: string;
  title: string;
  priority: Priority;
  category: Category;
  completed: boolean;
  createdAt: string;
}

export const PRIORITY_ORDER: Record<Priority, number> = {
  urgent: 0,
  high: 1,
  medium: 2,
  low: 3,
};

export const PRIORITY_CONFIG: Record<Priority, {
  label: string;
  emoji: string;
  color: string;
  bg: string;
  border: string;
  dot: string;
}> = {
  urgent: {
    label: 'Urgent',
    emoji: '🔥',
    color: 'text-rose-500',
    bg: 'bg-rose-50',
    border: 'border-rose-400',
    dot: 'bg-rose-400',
  },
  high: {
    label: 'High',
    emoji: '⚡',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    border: 'border-orange-400',
    dot: 'bg-orange-400',
  },
  medium: {
    label: 'Medium',
    emoji: '✨',
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    border: 'border-blue-400',
    dot: 'bg-blue-400',
  },
  low: {
    label: 'Low',
    emoji: '💤',
    color: 'text-slate-400',
    bg: 'bg-slate-50',
    border: 'border-slate-300',
    dot: 'bg-slate-300',
  },
};

export const CATEGORY_CONFIG: Record<Category, { label: string; emoji: string; color: string }> = {
  work:     { label: 'Work',     emoji: '💼', color: 'bg-indigo-100 text-indigo-700' },
  personal: { label: 'Personal', emoji: '🌸', color: 'bg-purple-100 text-purple-700' },
  health:   { label: 'Health',   emoji: '💪', color: 'bg-green-100 text-green-700'   },
  finance:  { label: 'Finance',  emoji: '💰', color: 'bg-emerald-100 text-emerald-700' },
  learning: { label: 'Learning', emoji: '📚', color: 'bg-amber-100 text-amber-700'   },
  other:    { label: 'Other',    emoji: '🎯', color: 'bg-gray-100 text-gray-500'     },
};
