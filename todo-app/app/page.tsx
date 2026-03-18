'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Inbox, CheckCheck, AlertTriangle } from 'lucide-react';
import { useTodos } from '@/src/hooks/useTodos';
import { useAura } from '@/src/hooks/useAura';
import { useUser } from '@/src/hooks/useUser';
import { usePreferences } from '@/src/hooks/usePreferences';
import { Navbar } from '@/src/components/Navbar';
import { TodoCard } from '@/src/components/TodoCard';
import { QuickAddModal } from '@/src/components/QuickAddModal';
import { CommandPalette } from '@/src/components/CommandPalette';
import { Spinner } from '@/src/components/ui/Spinner';
import { Priority } from '@/src/types/todo';
import clsx from 'clsx';

type Filter = 'all' | Priority | 'done';

export default function Home() {
  const router = useRouter();
  const { user, isLoggedIn, isHydrated } = useUser();
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();
  const { points: auraPoints, tier: auraTier, addXP } = useAura();
  const { preferences } = usePreferences();
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [filter, setFilter] = useState<Filter>('all');

  // Auth guard
  useEffect(() => {
    if (isHydrated && !isLoggedIn) router.replace('/login');
  }, [isHydrated, isLoggedIn, router]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCmdOpen(prev => !prev);
        return;
      }
      const active = document.activeElement;
      const isTyping = active?.tagName === 'INPUT' || active?.tagName === 'TEXTAREA';
      if (e.key === 'n' && !isTyping && !e.metaKey && !e.ctrlKey) {
        setIsQuickAddOpen(true);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const handleToggle = (id: string) => {
    const todo = todos.find(t => t.id === id);
    if (todo && !todo.completed) addXP(todo.priority);
    toggleTodo(id);
  };

  // Show spinner while hydrating or redirecting
  if (!isHydrated || !isLoggedIn) {
    return (
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center">
        <Spinner size="md" />
      </div>
    );
  }

  const activeTodos = todos.filter(t => !t.completed);
  const urgentCount = activeTodos.filter(t => t.priority === 'urgent').length;
  const doneCount = todos.filter(t => t.completed).length;

  const filteredTodos = todos.filter(t => {
    if (filter === 'done') return t.completed;
    if (filter === 'all') return !t.completed;
    return !t.completed && t.priority === filter;
  });

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });

  const tabs: { key: Filter; label: string; emoji: string; count: number }[] = [
    { key: 'all',    label: 'All',    emoji: '📋', count: activeTodos.length },
    { key: 'urgent', label: 'Urgent', emoji: '🔥', count: activeTodos.filter(t => t.priority === 'urgent').length },
    { key: 'high',   label: 'High',   emoji: '⚡', count: activeTodos.filter(t => t.priority === 'high').length },
    { key: 'medium', label: 'Medium', emoji: '✨', count: activeTodos.filter(t => t.priority === 'medium').length },
    { key: 'low',    label: 'Low',    emoji: '💤', count: activeTodos.filter(t => t.priority === 'low').length },
    { key: 'done',   label: 'Done',   emoji: '✅', count: doneCount },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 font-sans">
      <Navbar
        onOpenCommandPalette={() => setIsCmdOpen(true)}
        auraPoints={auraPoints}
        auraTier={auraTier}
        user={user}
      />

      <main className="max-w-2xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-1">{today}</p>
          <h1 className="text-2xl font-bold text-zinc-900 tracking-tight">
            {user?.username ? `${user.username}'s Tasks ✦` : 'My Tasks ✦'}
          </h1>
          {urgentCount > 0 && (
            <div className="flex items-center gap-1.5 mt-2 text-sm text-rose-500 font-medium">
              <AlertTriangle size={14} />
              <span>{urgentCount} urgent {urgentCount === 1 ? 'task' : 'tasks'} need attention 👀</span>
            </div>
          )}
        </div>

        {/* Aura progress bar (mobile) */}
        <div className="sm:hidden mb-5 p-3 bg-white rounded-xl border border-zinc-100">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-zinc-500">{auraTier.emoji} {auraTier.label}</span>
            <span className="text-xs font-bold text-zinc-700">{auraPoints} aura</span>
          </div>
          {auraTier.next && (
            <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-zinc-900 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, ((auraPoints - auraTier.min) / (auraTier.next - auraTier.min)) * 100)}%` }}
              />
            </div>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-1 mb-5 bg-white p-1 rounded-2xl border border-zinc-100 shadow-sm overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={clsx(
                'flex-shrink-0 flex-1 flex items-center justify-center gap-1 py-1.5 text-xs font-semibold rounded-xl transition-all min-w-0',
                filter === tab.key
                  ? 'bg-zinc-900 text-white shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-700 hover:bg-zinc-50'
              )}
            >
              <span className="hidden sm:inline">{tab.emoji}</span>
              {tab.label}
              {tab.count > 0 && (
                <span className={clsx(
                  'text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none',
                  filter === tab.key ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-500'
                )}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Todo List */}
        <div className="space-y-2">
          {filteredTodos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-14 h-14 bg-white border border-zinc-100 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                {filter === 'done'
                  ? <CheckCheck size={22} className="text-zinc-300" />
                  : <Inbox size={22} className="text-zinc-300" />
                }
              </div>
              <p className="text-sm font-semibold text-zinc-500">
                {filter === 'done' ? 'Nothing completed yet 😅' : 'All clear bestie 🙌'}
              </p>
              <p className="text-xs text-zinc-400 mt-1">
                {filter === 'done' ? 'Complete some tasks to see them here' : 'Press N or tap + to add a task'}
              </p>
            </div>
          ) : (
            filteredTodos.map(todo => (
              <TodoCard
                key={todo.id}
                todo={todo}
                onToggle={handleToggle}
                onDelete={deleteTodo}
                cardVariant={preferences.cardVariant}
                badgeSize={preferences.badgeSize}
              />
            ))
          )}
        </div>
      </main>

      {/* Floating Action Button */}
      <button
        onClick={() => setIsQuickAddOpen(true)}
        title="Add task (N)"
        className="fixed bottom-6 right-6 w-12 h-12 bg-zinc-900 hover:bg-zinc-700 text-white rounded-2xl shadow-lg shadow-zinc-900/25 flex items-center justify-center transition-all duration-150 hover:scale-105 active:scale-95"
      >
        <Plus size={22} strokeWidth={2.5} />
      </button>

      <QuickAddModal
        isOpen={isQuickAddOpen}
        onClose={() => setIsQuickAddOpen(false)}
        onAdd={(title, priority, category, tags) => addTodo(title, priority, category, tags)}
      />

      <CommandPalette
        isOpen={isCmdOpen}
        onClose={() => setIsCmdOpen(false)}
        todos={todos}
        onToggle={handleToggle}
        onOpenQuickAdd={() => setIsQuickAddOpen(true)}
      />
    </div>
  );
}
