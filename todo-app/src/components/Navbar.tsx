'use client';

import Link from 'next/link';
import { Command, Settings } from 'lucide-react';
import { Avatar } from '@/src/components/ui/Avatar';
import { getDailyVibe } from '@/src/hooks/useAura';
import type { AuraTier } from '@/src/hooks/useAura';
import type { UserProfile } from '@/src/types/user';

interface NavbarProps {
  onOpenCommandPalette: () => void;
  auraPoints: number;
  auraTier: AuraTier;
  user: UserProfile | null;
}

export function Navbar({ onOpenCommandPalette, auraPoints, auraTier, user }: NavbarProps) {
  const vibe = getDailyVibe();

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-zinc-100">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
        {/* Left: logo + settings link */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-7 h-7 bg-zinc-900 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm leading-none">✦</span>
            </div>
            <span className="font-semibold text-zinc-900 tracking-tight">Focus</span>
          </div>

          <Link
            href="/settings"
            className="hidden sm:flex items-center gap-1 text-[11px] font-medium text-zinc-400 hover:text-zinc-600 transition-colors px-2 py-1 rounded-lg hover:bg-zinc-50"
          >
            <Settings size={11} />
            <span>settings</span>
          </Link>

          <span className="hidden md:block text-[11px] text-zinc-400 truncate italic">
            {vibe}
          </span>
        </div>

        {/* Right: aura chip + avatar + cmd */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-zinc-50 border border-zinc-100 rounded-full">
            <span className="text-sm leading-none">{auraTier.emoji}</span>
            <span className="text-[11px] font-semibold text-zinc-600">{auraPoints} aura</span>
          </div>

          <Link href="/settings">
            <Avatar name={user?.username ?? 'You'} src={user?.avatarUrl} size="sm" />
          </Link>

          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-zinc-400 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 rounded-lg transition-colors"
          >
            <Command size={11} />
            <kbd className="font-mono text-zinc-300">⌘K</kbd>
          </button>
        </div>
      </div>
    </nav>
  );
}
