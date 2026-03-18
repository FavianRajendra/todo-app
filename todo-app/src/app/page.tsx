'use client';

import { useState } from 'react';
import { Search, Mail } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/Input';
import { Card } from '@/src/components/ui/Card';
import { Badge } from '@/src/components/ui/Badge';
import { Avatar } from '@/src/components/ui/avatar';
import { Spinner } from '@/src/components/ui/spinner';

export default function ComponentShowcase() {
  const [loadingVariant, setLoadingVariant] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState('');

  const triggerLoading = (v: string) => {
    setLoadingVariant(v);
    setTimeout(() => setLoadingVariant(null), 1800);
  };

  const handleValidate = (val: string) => {
    setInputValue(val);
    setInputError(val.length > 0 && val.length < 4 ? 'Minimum 4 characters' : '');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-12 space-y-10">

        {/* Page title */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">UI Components</h1>
          <p className="text-sm text-gray-500 mt-1">All variants of every component in one place.</p>
        </div>

        {/* ── Button ── */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Button</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card padding="md">
              <p className="text-xs font-medium text-gray-500 mb-3">Variants</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
              </div>
            </Card>

            <Card padding="md">
              <p className="text-xs font-medium text-gray-500 mb-3">Sizes</p>
              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
            </Card>

            <Card padding="md">
              <p className="text-xs font-medium text-gray-500 mb-3">Loading state (click to demo)</p>
              <div className="flex flex-wrap gap-2">
                {(['primary', 'secondary', 'outline', 'danger'] as const).map(v => (
                  <Button
                    key={v}
                    variant={v}
                    isLoading={loadingVariant === v}
                    onClick={() => triggerLoading(v)}
                  >
                    {v}
                  </Button>
                ))}
              </div>
            </Card>

            <Card padding="md">
              <p className="text-xs font-medium text-gray-500 mb-3">Disabled</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="primary" disabled>Primary</Button>
                <Button variant="outline" disabled>Outline</Button>
                <Button variant="danger" disabled>Danger</Button>
              </div>
            </Card>
          </div>
        </section>

        {/* ── Input ── */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Input</h2>
          <Card padding="md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="Default" placeholder="Type something..." />
              <Input
                label="With prefix"
                placeholder="Search..."
                prefix={<Search size={14} />}
              />
              <Input
                label="With hint"
                type="email"
                placeholder="you@example.com"
                prefix={<Mail size={14} />}
                hint="We'll never share your email."
              />
              <Input
                label="With validation"
                value={inputValue}
                onChange={e => handleValidate(e.target.value)}
                placeholder="Min 4 characters"
                error={inputError}
              />
              <Input label="Disabled" placeholder="Not editable" disabled />
            </div>
          </Card>
        </section>

        {/* ── Card ── */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Card</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {(['default', 'elevated', 'bordered', 'ghost', 'glass'] as const).map(v => (
              <Card key={v} variant={v} padding="md">
                <p className="text-sm font-semibold text-gray-800 capitalize">{v}</p>
                <p className="text-xs text-gray-400 mt-1">variant=&quot;{v}&quot;</p>
              </Card>
            ))}
            <Card variant="elevated" padding="md" onClick={() => {}}>
              <p className="text-sm font-semibold text-gray-800">Clickable</p>
              <p className="text-xs text-gray-400 mt-1">hover for lift effect</p>
            </Card>
          </div>
        </section>

        {/* ── Badge ── */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Badge</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card padding="md">
              <p className="text-xs font-medium text-gray-500 mb-3">Priority</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="urgent" emoji="🔥">Urgent</Badge>
                <Badge variant="high" emoji="⚡">High</Badge>
                <Badge variant="medium" emoji="✨">Medium</Badge>
                <Badge variant="low" emoji="💤">Low</Badge>
              </div>
            </Card>

            <Card padding="md">
              <p className="text-xs font-medium text-gray-500 mb-3">Status</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="success" emoji="✅">Done</Badge>
                <Badge variant="info" emoji="💡">Info</Badge>
                <Badge variant="warning" emoji="⚠️">Warning</Badge>
                <Badge variant="default">Default</Badge>
              </div>
            </Card>

            <Card padding="md">
              <p className="text-xs font-medium text-gray-500 mb-3">Categories</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="work" emoji="💼">Work</Badge>
                <Badge variant="personal" emoji="🌸">Personal</Badge>
                <Badge variant="health" emoji="💪">Health</Badge>
                <Badge variant="finance" emoji="💰">Finance</Badge>
                <Badge variant="learning" emoji="📚">Learning</Badge>
                <Badge variant="other" emoji="🎯">Other</Badge>
              </div>
            </Card>

            <Card padding="md">
              <p className="text-xs font-medium text-gray-500 mb-3">Sizes</p>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary" size="sm">sm</Badge>
                <Badge variant="urgent" size="sm">sm urgent</Badge>
                <Badge variant="success" size="md">md done</Badge>
                <Badge variant="info" size="md">md info</Badge>
              </div>
            </Card>
          </div>
        </section>

        {/* ── Avatar ── */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Avatar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card padding="md">
              <p className="text-xs font-medium text-gray-500 mb-3">Sizes (initials)</p>
              <div className="flex items-end gap-4">
                {(['sm', 'md', 'lg'] as const).map(size => (
                  <div key={size} className="flex flex-col items-center gap-2">
                    <Avatar name="Alex Rivera" size={size} />
                    <span className="text-xs text-gray-400">{size}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card padding="md">
              <p className="text-xs font-medium text-gray-500 mb-3">With image src</p>
              <div className="flex items-end gap-4">
                {(['sm', 'md', 'lg'] as const).map(size => (
                  <div key={size} className="flex flex-col items-center gap-2">
                    <Avatar
                      name="Jane Doe"
                      size={size}
                      src="https://i.pravatar.cc/150?img=47"
                    />
                    <span className="text-xs text-gray-400">{size}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card padding="md">
              <p className="text-xs font-medium text-gray-500 mb-3">Initials extraction</p>
              <div className="flex flex-wrap gap-4">
                {['Alice', 'Bob Martin', 'Charlie D. Brown', 'DJ'].map(name => (
                  <div key={name} className="flex flex-col items-center gap-1.5">
                    <Avatar name={name} size="md" />
                    <span className="text-xs text-gray-400">{name}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </section>

        {/* ── Spinner ── */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">Spinner</h2>
          <Card padding="md">
            <div className="flex items-end gap-8 flex-wrap">
              {(['sm', 'md', 'lg'] as const).map(size => (
                <div key={size} className="flex flex-col items-center gap-3">
                  <Spinner size={size} />
                  <span className="text-xs text-gray-400">{size}</span>
                </div>
              ))}
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center">
                  <Spinner size="sm" />
                </div>
                <span className="text-xs text-gray-400">on dark</span>
              </div>
              <div className="flex flex-col items-center gap-3">
                <Button variant="primary" isLoading>Loading</Button>
                <span className="text-xs text-gray-400">in button</span>
              </div>
            </div>
          </Card>
        </section>

      </div>
    </div>
  );
}
