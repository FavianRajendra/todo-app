'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Avatar, AvatarGroup } from '@/src/components/ui/Avatar';
import { Input } from '@/src/components/ui/Input';
import { Spinner } from '@/src/components/ui/Spinner';
import { Button } from '@/src/components/ui/button';
import { AURA_TIERS } from '@/src/hooks/useAura';

const DEMO_USERS = [
  'Alex Rivera', 'Jamie Chen', 'Sam Park', 'Morgan Lee',
  'Taylor Kim', 'Jordan Wu', 'Casey Nguyen', 'Riley Patel',
];

export default function ShowcasePage() {
  const [showPassword, setShowPassword] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState('');
  const [loadingBtn, setLoadingBtn] = useState<string | null>(null);

  const handleLoadingDemo = (id: string) => {
    setLoadingBtn(id);
    setTimeout(() => setLoadingBtn(null), 2000);
  };

  const handleValidate = (val: string) => {
    setInputValue(val);
    if (val.length > 0 && val.length < 3) {
      setInputError('Too short bestie 💀');
    } else {
      setInputError('');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="max-w-3xl mx-auto px-4 h-14 flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-700 transition-colors"
          >
            <ArrowLeft size={13} />
            back to app
          </Link>
          <span className="text-zinc-200">/</span>
          <span className="text-sm font-semibold text-zinc-800">Component Lab</span>
          <span className="text-base leading-none">🧪</span>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 py-12 space-y-16">

        {/* Hero */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-zinc-900 text-white text-xs font-semibold rounded-full mb-4">
            <span>✦</span>
            <span>Focus Design System</span>
          </div>
          <h1 className="text-4xl font-bold text-zinc-900 tracking-tight mb-3">
            Component Lab ✨
          </h1>
          <p className="text-zinc-500 text-base max-w-md mx-auto">
            all the lil building blocks that make the app go fr fr.
            interactive, accessible, and lowkey cute 💅
          </p>
        </div>

        {/* ─── Avatars ─── */}
        <section>
          <SectionHeader emoji="👤" title="Avatar" subtitle="auto-generates unique gradient per name — no two are the same" />

          <div className="space-y-6">
            <Card variant="elevated" padding="lg">
              <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">All Sizes</p>
              <div className="flex items-end gap-4 flex-wrap">
                {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map(size => (
                  <div key={size} className="flex flex-col items-center gap-2">
                    <Avatar name="Alex Rivera" size={size} />
                    <span className="text-[10px] text-zinc-400">{size}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card variant="elevated" padding="lg">
              <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">Unique Gradients per Name</p>
              <div className="flex flex-wrap gap-3">
                {DEMO_USERS.map(name => (
                  <div key={name} className="flex flex-col items-center gap-1.5">
                    <Avatar name={name} size="md" />
                    <span className="text-[10px] text-zinc-500 max-w-[64px] text-center leading-tight">{name.split(' ')[0]}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card variant="elevated" padding="lg">
              <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">Avatar Group</p>
              <div className="flex items-center gap-6 flex-wrap">
                <div className="flex flex-col items-center gap-2">
                  <AvatarGroup names={DEMO_USERS.slice(0, 3)} size="sm" />
                  <span className="text-[10px] text-zinc-400">3 members</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <AvatarGroup names={DEMO_USERS} max={4} size="sm" />
                  <span className="text-[10px] text-zinc-400">+overflow</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <AvatarGroup names={DEMO_USERS} max={3} size="md" />
                  <span className="text-[10px] text-zinc-400">medium size</span>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* ─── Badges ─── */}
        <section>
          <SectionHeader emoji="🏷️" title="Badge" subtitle="lil chips for everything — priorities, categories, statuses" />

          <div className="space-y-6">
            <Card variant="elevated" padding="lg">
              <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">Priority Variants</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="urgent" emoji="🔥">Urgent</Badge>
                <Badge variant="high" emoji="⚡">High</Badge>
                <Badge variant="medium" emoji="✨">Medium</Badge>
                <Badge variant="low" emoji="💤">Low</Badge>
              </div>
            </Card>

            <Card variant="elevated" padding="lg">
              <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">Category Variants</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="work" emoji="💼">Work</Badge>
                <Badge variant="personal" emoji="🌸">Personal</Badge>
                <Badge variant="health" emoji="💪">Health</Badge>
                <Badge variant="finance" emoji="💰">Finance</Badge>
                <Badge variant="learning" emoji="📚">Learning</Badge>
                <Badge variant="other" emoji="🎯">Other</Badge>
              </div>
            </Card>

            <Card variant="elevated" padding="lg">
              <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">Status + Sizes</p>
              <div className="flex flex-wrap gap-2 items-center">
                <Badge variant="success" emoji="✅" size="sm">Done</Badge>
                <Badge variant="info" emoji="💡" size="sm">Info</Badge>
                <Badge variant="warning" emoji="⚠️" size="sm">Warning</Badge>
                <Badge variant="default" size="sm">Default</Badge>
                <span className="text-zinc-200 mx-1">|</span>
                <Badge variant="success" emoji="✅" size="md">Done (md)</Badge>
                <Badge variant="urgent" emoji="🔥" size="md">Urgent (md)</Badge>
              </div>
            </Card>
          </div>
        </section>

        {/* ─── Cards ─── */}
        <section>
          <SectionHeader emoji="🃏" title="Card" subtitle="versatile containers with 5 variants and 4 padding options" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {([
              { v: 'default',  label: 'Default',  desc: 'subtle shadow, clean border' },
              { v: 'elevated', label: 'Elevated',  desc: 'stronger shadow, more presence' },
              { v: 'bordered', label: 'Bordered',  desc: 'thick border, no shadow' },
              { v: 'ghost',    label: 'Ghost',     desc: 'transparent, no border' },
              { v: 'glass',    label: 'Glass',     desc: 'frosted glass effect ✨' },
            ] as const).map(({ v, label, desc }) => (
              <Card key={v} variant={v} padding="md" onClick={() => {}}>
                <p className="text-sm font-semibold text-zinc-800 mb-1">{label}</p>
                <p className="text-xs text-zinc-400">{desc}</p>
                <div className="mt-3 flex gap-1.5">
                  <Badge variant="default" size="sm">variant=&quot;{v}&quot;</Badge>
                </div>
              </Card>
            ))}

            <Card variant="elevated" padding="lg" className="sm:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-zinc-800">Clickable Card</p>
                  <p className="text-xs text-zinc-400 mt-0.5">hover to see lift effect — click me!</p>
                </div>
                <span className="text-2xl">👆</span>
              </div>
            </Card>
          </div>
        </section>

        {/* ─── Inputs ─── */}
        <section>
          <SectionHeader emoji="⌨️" title="Input" subtitle="forms that don't make you cry. with labels, hints, and errors" />

          <Card variant="elevated" padding="lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input
                label="Default"
                placeholder="type something..."
              />
              <Input
                label="With prefix"
                placeholder="search anything"
                prefix={<Search size={14} />}
              />
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                prefix={<Mail size={14} />}
                hint="we won't spam fr 🤝"
              />
              <Input
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="super secret"
                prefix={<Lock size={14} />}
                suffix={
                  <button onClick={() => setShowPassword(p => !p)} className="hover:text-zinc-600 transition-colors">
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                }
              />
              <Input
                label="With validation"
                value={inputValue}
                onChange={e => handleValidate(e.target.value)}
                placeholder="min 3 chars"
                error={inputError}
              />
              <Input
                label="Disabled"
                placeholder="can't touch this 🎵"
                disabled
                className="opacity-50 cursor-not-allowed"
              />
            </div>
          </Card>
        </section>

        {/* ─── Buttons ─── */}
        <section>
          <SectionHeader emoji="🔘" title="Button" subtitle="all variants, all sizes — with loading states too" />

          <div className="space-y-4">
            <Card variant="elevated" padding="lg">
              <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">Variants</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger 💀</Button>
              </div>
            </Card>

            <Card variant="elevated" padding="lg">
              <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">Sizes</p>
              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
            </Card>

            <Card variant="elevated" padding="lg">
              <p className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest mb-4">Loading States (click to demo)</p>
              <div className="flex flex-wrap gap-2">
                {(['primary', 'secondary', 'outline', 'danger'] as const).map(v => (
                  <Button
                    key={v}
                    variant={v}
                    isLoading={loadingBtn === v}
                    onClick={() => handleLoadingDemo(v)}
                  >
                    {loadingBtn === v ? 'loading...' : `${v} btn`}
                  </Button>
                ))}
              </div>
            </Card>
          </div>
        </section>

        {/* ─── Spinners ─── */}
        <section>
          <SectionHeader emoji="⏳" title="Spinner" subtitle="for when stuff is loading (we've all been there)" />

          <Card variant="elevated" padding="lg">
            <div className="flex items-end gap-6 flex-wrap">
              {(['xs', 'sm', 'md', 'lg'] as const).map(size => (
                <div key={size} className="flex flex-col items-center gap-3">
                  <Spinner size={size} className="text-zinc-700" />
                  <span className="text-[10px] text-zinc-400">{size}</span>
                </div>
              ))}
              <div className="flex flex-col items-center gap-3">
                <Spinner size="md" className="text-rose-500" />
                <span className="text-[10px] text-zinc-400">colored</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center">
                  <Spinner size="sm" className="text-white" />
                </div>
                <span className="text-[10px] text-zinc-400">on dark</span>
              </div>
            </div>
          </Card>
        </section>

        {/* ─── Aura Tiers (the surprise system) ─── */}
        <section>
          <SectionHeader emoji="✨" title="Aura System" subtitle="earn xp by completing tasks. the harder the task, the more aura 👑" />

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {AURA_TIERS.map((tier, i) => (
              <Card key={tier.label} variant="elevated" padding="md" className="text-center">
                <div className="text-3xl mb-2">{tier.emoji}</div>
                <p className="text-xs font-bold text-zinc-800">{tier.label}</p>
                <p className="text-[10px] text-zinc-400 mt-0.5">{tier.min}+ aura</p>
                {i < AURA_TIERS.length - 1 && (
                  <div className="mt-2 h-1 bg-zinc-100 rounded-full" />
                )}
              </Card>
            ))}
          </div>

          <Card variant="ghost" padding="md" className="mt-4">
            <div className="flex flex-wrap gap-3 text-xs text-zinc-500">
              <span className="flex items-center gap-1"><span>🔥</span> Urgent = 50 aura</span>
              <span className="flex items-center gap-1"><span>⚡</span> High = 30 aura</span>
              <span className="flex items-center gap-1"><span>✨</span> Medium = 20 aura</span>
              <span className="flex items-center gap-1"><span>💤</span> Low = 10 aura</span>
            </div>
          </Card>
        </section>

        {/* Footer */}
        <div className="text-center py-8 border-t border-zinc-100">
          <p className="text-xs text-zinc-400">built with ✦ focus design system</p>
          <Link href="/" className="inline-flex items-center gap-1 mt-2 text-sm font-semibold text-zinc-700 hover:text-zinc-900 transition-colors">
            <ArrowLeft size={14} />
            back to tasks
          </Link>
        </div>

      </main>
    </div>
  );
}

function SectionHeader({ emoji, title, subtitle }: { emoji: string; title: string; subtitle: string }) {
  return (
    <div className="mb-5">
      <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2">
        <span>{emoji}</span>
        {title}
      </h2>
      <p className="text-sm text-zinc-400 mt-0.5">{subtitle}</p>
    </div>
  );
}
