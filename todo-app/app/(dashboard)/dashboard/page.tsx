'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Inbox, CheckCheck, AlertTriangle } from 'lucide-react';
import { useUser } from '@/src/hooks/useUser';
import { useTodos } from '@/src/hooks/useTodos';
import { useAura } from '@/src/hooks/useAura';
import { usePreferences } from '@/src/hooks/usePreferences';
import { TodoCard } from '@/src/components/TodoCard';
import { QuickAddModal } from '@/src/components/QuickAddModal';
import { CommandPalette } from '@/src/components/CommandPalette';
import { Spinner } from '@/src/components/ui/Spinner';
import { Priority } from '@/src/types/todo';
import clsx from 'clsx';

type Filter = 'all' | Priority | 'done';

const TABS: { key: Filter; label: string; emoji: string }[] = [
  { key: 'all',    label: 'All',    emoji: '📋' },
  { key: 'urgent', label: 'Urgent', emoji: '🔥' },
  { key: 'high',   label: 'High',   emoji: '⚡' },
  { key: 'medium', label: 'Medium', emoji: '✨' },
  { key: 'low',    label: 'Low',    emoji: '💤' },
  { key: 'done',   label: 'Done',   emoji: '✅' },
];

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoggedIn, isHydrated } = useUser();
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();
  const { addXP } = useAura();
  const { preferences } = usePreferences();

  const [filter, setFilter] = useState<Filter>('all');
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [isCmdOpen, setIsCmdOpen] = useState(false);

  useEffect(() => {
    if (isHydrated && !isLoggedIn) router.replace('/login');
  }, [isHydrated, isLoggedIn, router]);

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

  if (!isHydrated) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="md" />
      </div>
    );
  }

  const activeTodos = todos.filter(t => !t.completed);
  const doneCount   = todos.filter(t => t.completed).length;
  const urgentCount = activeTodos.filter(t => t.priority === 'urgent').length;

  const filteredTodos = todos.filter(t => {
    if (filter === 'done') return t.completed;
    if (filter === 'all')  return !t.completed;
    return !t.completed && t.priority === filter;
  });

  const handleToggle = (id: string) => {
    const todo = todos.find(t => t.id === id);
    if (todo && !todo.completed) addXP(todo.priority);
    toggleTodo(id);
  };

  const tabCounts: Record<Filter, number> = {
    all:    activeTodos.length,
    urgent: activeTodos.filter(t => t.priority === 'urgent').length,
    high:   activeTodos.filter(t => t.priority === 'high').length,
    medium: activeTodos.filter(t => t.priority === 'medium').length,
    low:    activeTodos.filter(t => t.priority === 'low').length,
    done:   doneCount,
  };

  return (
    <>
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-0.5 text-slate-500">
          Welcome back,{' '}
          <span className="font-semibold text-slate-700">{user?.username ?? 'there'}</span>!
        </p>
        {urgentCount > 0 && (
          <div className="flex items-center gap-1.5 mt-2 text-sm text-rose-500 font-medium">
            <AlertTriangle size={14} />
            <span>{urgentCount} urgent {urgentCount === 1 ? 'task' : 'tasks'} need attention</span>
          </div>
        )}
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 mb-4 bg-white p-1 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        {TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={clsx(
              'flex-shrink-0 flex-1 flex items-center justify-center gap-1 py-1.5 text-xs font-semibold rounded-xl transition-all min-w-0',
              filter === tab.key
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            )}
          >
            <span className="hidden sm:inline">{tab.emoji}</span>
            {tab.label}
            {tabCounts[tab.key] > 0 && (
              <span className={clsx(
                'text-[10px] px-1.5 py-0.5 rounded-full font-bold leading-none',
                filter === tab.key ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
              )}>
                {tabCounts[tab.key]}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Todo list */}
      <div className="space-y-2">
        {filteredTodos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-14 h-14 bg-white border border-slate-200 rounded-2xl flex items-center justify-center mb-4 shadow-sm">
              {filter === 'done'
                ? <CheckCheck size={22} className="text-slate-300" />
                : <Inbox size={22} className="text-slate-300" />
              }
            </div>
            <p className="text-sm font-semibold text-slate-500">
              {filter === 'done' ? 'Nothing completed yet' : 'All clear!'}
            </p>
            <p className="text-xs text-slate-400 mt-1">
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

      {/* FAB */}
      <button
        onClick={() => setIsQuickAddOpen(true)}
        title="Add task (N)"
        className="fixed bottom-6 right-6 w-12 h-12 bg-slate-900 hover:bg-slate-700 text-white rounded-2xl shadow-lg shadow-slate-900/25 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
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
    </>
  );
}
