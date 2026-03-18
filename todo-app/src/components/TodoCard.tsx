'use client';

import { useState, useRef } from 'react';
import { Trash2 } from 'lucide-react';
import { Todo, PRIORITY_CONFIG, CATEGORY_CONFIG } from '@/src/types/todo';
import { Badge } from '@/src/components/ui/Badge';
import clsx from 'clsx';

interface TodoCardProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const CONFETTI_EMOJIS = ['✨', '🎉', '🔥', '💫', '⭐', '🎊', '💥', '🌟'];

interface Particle {
  id: number;
  emoji: string;
  x: number;
  delay: number;
}

export function TodoCard({ todo, onToggle, onDelete }: TodoCardProps) {
  const [hovered, setHovered] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const counterRef = useRef(0);
  const priority = PRIORITY_CONFIG[todo.priority];
  const category = CATEGORY_CONFIG[todo.category];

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

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={clsx(
        'group relative flex items-center gap-3 px-4 py-3.5 bg-white rounded-xl border transition-all duration-150',
        'border-zinc-100 hover:border-zinc-200 hover:shadow-sm',
        todo.completed && 'opacity-50'
      )}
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

        {/* Confetti particles */}
        {particles.map(p => (
          <span
            key={p.id}
            className="particle"
            style={{
              left: `${p.x}px`,
              top: '-4px',
              animationDelay: `${p.delay}ms`,
            }}
          >
            {p.emoji}
          </span>
        ))}
      </div>

      {/* Title */}
      <p className={clsx(
        'flex-1 text-sm font-medium text-zinc-800 truncate',
        todo.completed && 'line-through text-zinc-400'
      )}>
        {todo.title}
      </p>

      {/* Badges */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <Badge variant={todo.category} emoji={category.emoji}>
          {category.label}
        </Badge>
        <Badge variant={todo.priority} emoji={priority.emoji}>
          {priority.label}
        </Badge>
      </div>

      {/* Delete */}
      <button
        onClick={() => onDelete(todo.id)}
        className={clsx(
          'p-1 rounded-md text-zinc-300 hover:text-rose-400 hover:bg-rose-50 transition-all',
          hovered ? 'opacity-100' : 'opacity-0'
        )}
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}
