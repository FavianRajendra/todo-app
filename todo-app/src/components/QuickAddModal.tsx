'use client';

import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';
import { Priority, PRIORITY_CONFIG } from '@/src/types/todo';
import { useCategories } from '@/src/hooks/useCategories';
import { Button } from '@/src/components/ui/button';
import clsx from 'clsx';

const priorities: Priority[] = ['urgent', 'high', 'medium', 'low'];

interface QuickAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (title: string, priority: Priority, category: string, tags: string[]) => void;
}

export function QuickAddModal({ isOpen, onClose, onAdd }: QuickAddModalProps) {
  const { allCategories } = useCategories();

  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState('work');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setTitle('');
      setPriority('medium');
      setCategory('work');
      setTagInput('');
      setTags([]);
    }
  }, [isOpen]);

  const addTag = (value: string) => {
    const trimmed = value.trim();
    if (trimmed && !tags.includes(trimmed) && tags.length < 4) {
      setTags(prev => [...prev, trimmed]);
    }
    setTagInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim(), priority, category, tags);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full sm:max-w-lg mx-0 sm:mx-4 bg-white rounded-t-2xl sm:rounded-2xl shadow-2xl border border-zinc-100">
        <div className="px-5 pt-5 pb-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <span className="text-lg leading-none">⚡</span>
              <h2 className="text-sm font-semibold text-zinc-900">New Task</h2>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-zinc-100 text-zinc-400 transition-colors">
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

              {/* Category — dynamic from useCategories */}
              <div>
                <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-2">Category</p>
                <div className="flex flex-wrap gap-1.5">
                  {allCategories.map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      className={clsx(
                        'px-3 py-1 text-xs font-semibold rounded-full transition-all flex items-center gap-1',
                        category === cat.id
                          ? cat.colorClass
                          : 'bg-zinc-50 text-zinc-400 hover:bg-zinc-100'
                      )}
                    >
                      <span>{cat.emoji}</span>
                      <span>{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div>
                <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-2">Tags</p>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-zinc-200 focus-within:border-zinc-400 transition-all">
                  <input
                    value={tagInput}
                    onChange={e => setTagInput(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') { e.preventDefault(); addTag(tagInput); }
                      if (e.key === ',')     { e.preventDefault(); addTag(tagInput); }
                    }}
                    placeholder="type a tag, press Enter"
                    className="flex-1 text-sm text-zinc-900 placeholder:text-zinc-300 outline-none bg-transparent"
                  />
                </div>
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {tags.map(tag => (
                      <span key={tag} className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-600">
                        {tag}
                        <button
                          type="button"
                          onClick={() => setTags(prev => prev.filter(t => t !== tag))}
                          className="hover:text-rose-500 transition-colors leading-none"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-2 mt-5">
              <Button type="button" variant="secondary" size="md" onClick={onClose} className="flex-1">
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="md" disabled={!title.trim()} className="flex-1">
                Add Task ✓
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
