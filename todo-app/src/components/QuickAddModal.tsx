'use client';

import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';
import { Priority, Category, PRIORITY_CONFIG, CATEGORY_CONFIG } from '@/src/types/todo';
import clsx from 'clsx';

const priorities: Priority[] = ['urgent', 'high', 'medium', 'low'];
const categories: Category[] = ['work', 'personal', 'health', 'finance', 'learning', 'other'];

interface QuickAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (title: string, priority: Priority, category: Category) => void;
}

export function QuickAddModal({ isOpen, onClose, onAdd }: QuickAddModalProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<Category>('work');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setTitle('');
      setPriority('medium');
      setCategory('work');
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim(), priority, category);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/20 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Sheet */}
      <div className="relative w-full sm:max-w-lg mx-0 sm:mx-4 bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl border border-zinc-100">
        <div className="px-5 pt-5 pb-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <span className="text-lg leading-none">⚡</span>
              <h2 className="text-sm font-semibold text-zinc-900">New Task</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-zinc-100 text-zinc-400 transition-colors"
            >
              <X size={15} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="what needs to get done? 👀"
              className="w-full text-base font-medium text-zinc-900 placeholder:text-zinc-300 outline-none mb-5 bg-transparent"
              onKeyDown={e => e.key === 'Escape' && onClose()}
            />

            <div className="space-y-4">
              {/* Priority */}
              <div>
                <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-2">Priority</p>
                <div className="flex gap-2">
                  {priorities.map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={clsx(
                        'flex-1 py-2 text-xs font-semibold rounded-xl border transition-all flex items-center justify-center gap-1',
                        priority === p
                          ? `${PRIORITY_CONFIG[p].bg} ${PRIORITY_CONFIG[p].color} border-transparent ring-1 ring-current ring-opacity-30`
                          : 'bg-zinc-50 text-zinc-400 border-zinc-100 hover:bg-zinc-100'
                      )}
                    >
                      <span>{PRIORITY_CONFIG[p].emoji}</span>
                      <span>{PRIORITY_CONFIG[p].label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Category */}
              <div>
                <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-2">Category</p>
                <div className="flex flex-wrap gap-1.5">
                  {categories.map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCategory(c)}
                      className={clsx(
                        'px-3 py-1 text-xs font-semibold rounded-full transition-all flex items-center gap-1',
                        category === c
                          ? CATEGORY_CONFIG[c].color
                          : 'bg-zinc-50 text-zinc-400 hover:bg-zinc-100'
                      )}
                    >
                      <span>{CATEGORY_CONFIG[c].emoji}</span>
                      <span>{CATEGORY_CONFIG[c].label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-2 mt-5">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 text-sm font-medium text-zinc-500 bg-zinc-50 hover:bg-zinc-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!title.trim()}
                className="flex-1 py-2.5 text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-700 rounded-xl transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Add Task ✓
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
