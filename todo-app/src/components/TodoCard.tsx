'use client';

import { useState, useRef } from 'react';
import { Trash2 } from 'lucide-react';
import { Todo, PRIORITY_CONFIG } from '@/src/types/todo';
import { CardVariant } from '@/src/types/preferences';
import { useCategories, BUILT_IN_IDS } from '@/src/hooks/useCategories';
import { Badge } from '@/src/components/ui/Badge';
import { Card } from '@/src/components/ui/Card';
import { Spinner } from '@/src/components/ui/Spinner';
import type { BadgeVariant } from '@/src/components/ui/Badge';
import clsx from 'clsx';

interface TodoCardProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  cardVariant?: CardVariant;
  badgeSize?: 'sm' | 'md';
}

const CONFETTI_EMOJIS = ['✨', '🎉', '🔥', '💫', '⭐', '🎊', '💥', '🌟'];

interface Particle {
  id: number;
  emoji: string;
  x: number;
  delay: number;
}

export function TodoCard({ todo, onToggle, onDelete, cardVariant = 'default', badgeSize = 'sm' }: TodoCardProps) {
  const [hovered, setHovered] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isDeleting, setIsDeleting] = useState(false);
  const counterRef = useRef(0);
  const { getCategoryConfig } = useCategories();

  const priority = PRIORITY_CONFIG[todo.priority];
  const category = getCategoryConfig(todo.category);
  const isCategoryBuiltIn = BUILT_IN_IDS.includes(todo.category as typeof BUILT_IN_IDS[number]);

  const handleToggle = () => {
    if (!todo.completed) {
      const newParticles: Particle[] = Array.from({ length: 6 }, (_, i) => ({
        id: counterRef.current++,
        emoji: CONFETTI_EMOJIS[Math.floor(Math.random() * CONFETTI_EMOJIS.length)],
        x: -20 + i * 12,
        delay: i * 60,
      }));
      setParticles(newParticles);
      setTimeout(() => setParticles([]), 800);
    }
    onToggle(todo.id);
  };

  const handleDelete = () => {
    if (isDeleting) return;
    setIsDeleting(true);
    setTimeout(() => onDelete(todo.id), 500);
  };

  return (
    <Card
      variant={cardVariant}
      padding="none"
      className={clsx('group relative overflow-hidden transition-all duration-150', todo.completed && 'opacity-50')}
    >
      {/* Deletion overlay — pops up over the card */}
      {isDeleting && (
        <div className="absolute inset-0 z-10 flex items-center justify-center gap-2 bg-white/80 backdrop-blur-[2px]">
          <Spinner size="sm" />
          <span className="text-xs font-medium text-zinc-400">Removing…</span>
        </div>
      )}

      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative flex items-center gap-3 px-4 py-3.5"
      >
        {/* Priority bar */}
        <div className={clsx('w-1 h-7 rounded-full flex-shrink-0', priority.dot)} />

        {/* Checkbox with confetti origin */}
        <div className="relative flex-shrink-0">
          <button
            onClick={handleToggle}
            className={clsx(
              'w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all',
              todo.completed
                ? 'bg-zinc-900 border-zinc-900'
                : 'border-zinc-300 hover:border-zinc-500'
            )}
          >
            {todo.completed && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>

          {particles.map(p => (
            <span
              key={p.id}
              className="particle"
              style={{ left: `${p.x}px`, top: '-4px', animationDelay: `${p.delay}ms` }}
            >
              {p.emoji}
            </span>
          ))}
        </div>

        {/* Title */}
        <div className="relative flex-1 min-w-0">
          <p className={clsx(
            'text-sm font-medium truncate transition-colors duration-300',
            todo.completed ? 'text-zinc-400' : 'text-zinc-800'
          )}>
            {todo.title}
          </p>
          <div
            className="absolute left-0 h-[1.5px] bg-zinc-500 rounded-full transition-all duration-500 ease-in-out"
            style={{ top: '50%', transform: 'translateY(-50%)', width: todo.completed ? '100%' : '0%' }}
          />
        </div>

        {/* Badges */}
        <div className="flex items-center gap-1.5 flex-shrink-0 flex-wrap justify-end">
          {(todo.tags ?? []).map(tag => (
            <Badge key={tag} variant="default" size={badgeSize}>{tag}</Badge>
          ))}
          <Badge
            variant={isCategoryBuiltIn ? todo.category as BadgeVariant : 'default'}
            className={!isCategoryBuiltIn ? category.colorClass : undefined}
            emoji={category.emoji}
            size={badgeSize}
          >
            {category.label}
          </Badge>
          <Badge variant={todo.priority as BadgeVariant} emoji={priority.emoji} size={badgeSize}>
            {priority.label}
          </Badge>
        </div>

        {/* Delete */}
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className={clsx(
            'p-1 rounded-md text-zinc-300 hover:text-rose-400 hover:bg-rose-50 transition-all flex-shrink-0',
            hovered ? 'opacity-100' : 'opacity-0'
          )}
        >
          <Trash2 size={14} />
        </button>
      </div>
    </Card>
  );
}
