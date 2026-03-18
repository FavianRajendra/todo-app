'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, Plus } from 'lucide-react';
import { Todo, PRIORITY_CONFIG } from '@/src/types/todo';
import clsx from 'clsx';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  todos: Todo[];
  onToggle: (id: string) => void;
  onOpenQuickAdd: () => void;
}

export function CommandPalette({ isOpen, onClose, todos, onToggle, onOpenQuickAdd }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const matchesQuery = (text: string) =>
    text.toLowerCase().includes(query.toLowerCase());

  const showAddAction = !query || matchesQuery('add new task');

  type ActionItem = { type: 'action'; id: string; label: string; action: () => void };
  type TodoItem = { type: 'todo' } & Todo;
  type Item = ActionItem | TodoItem;

  const items: Item[] = [
    ...(showAddAction
      ? [{ type: 'action' as const, id: 'add', label: 'Add new task', action: () => { onClose(); onOpenQuickAdd(); } }]
      : []),
    ...todos
      .filter(t => matchesQuery(t.title))
      .map(t => ({ type: 'todo' as const, ...t })),
  ];

  useEffect(() => { setSelected(0); }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(s => Math.min(s + 1, items.length - 1)); }
      if (e.key === 'ArrowUp')   { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)); }
      if (e.key === 'Enter') {
        e.preventDefault();
        const item = items[selected];
        if (!item) return;
        if (item.type === 'action') item.action();
        else { onToggle(item.id); onClose(); }
      }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, items, selected, onClose, onToggle]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[18vh]">
      <div className="absolute inset-0 bg-black/25 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-lg mx-4 bg-white rounded-2xl shadow-2xl shadow-zinc-900/10 border border-zinc-100 overflow-hidden">
        {/* Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-100">
          <Search size={15} className="text-zinc-400 flex-shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search tasks or type a command..."
            className="flex-1 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none bg-transparent"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-xs text-zinc-400 hover:text-zinc-600">
              Clear
            </button>
          )}
        </div>

        {/* Results */}
        <div className="max-h-64 overflow-y-auto py-1.5">
          {items.length === 0 && (
            <p className="text-center text-sm text-zinc-400 py-10">No results for &quot;{query}&quot;</p>
          )}
          {items.map((item, i) => (
            <button
              key={item.id}
              onClick={() => {
                if (item.type === 'action') item.action();
                else { onToggle(item.id); onClose(); }
              }}
              className={clsx(
                'w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors',
                selected === i ? 'bg-zinc-50' : 'hover:bg-zinc-50/60'
              )}
            >
              {item.type === 'action' ? (
                <>
                  <div className="w-6 h-6 bg-zinc-900 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Plus size={12} className="text-white" strokeWidth={2.5} />
                  </div>
                  <span className="text-sm font-medium text-zinc-800">{item.label}</span>
                </>
              ) : (
                <>
                  <div className={clsx('w-2 h-2 rounded-full flex-shrink-0 mt-0.5', PRIORITY_CONFIG[item.priority].dot)} />
                  <span className={clsx(
                    'flex-1 text-sm truncate',
                    item.completed ? 'line-through text-zinc-400' : 'text-zinc-800'
                  )}>
                    {item.title}
                  </span>
                  <span className={clsx('text-xs font-medium flex-shrink-0', PRIORITY_CONFIG[item.priority].color)}>
                    {PRIORITY_CONFIG[item.priority].label}
                  </span>
                  <span className="text-xs text-zinc-400 flex-shrink-0">
                    {item.completed ? 'Mark undone' : 'Mark done'}
                  </span>
                </>
              )}
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-zinc-100 flex items-center gap-4">
          <span className="text-[11px] text-zinc-400">↑↓ navigate</span>
          <span className="text-[11px] text-zinc-400">↵ select</span>
          <span className="text-[11px] text-zinc-400">esc close</span>
        </div>
      </div>
    </div>
  );
}
