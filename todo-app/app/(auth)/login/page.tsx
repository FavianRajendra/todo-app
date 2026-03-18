'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import { useUser } from '@/src/hooks/useUser';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/Input';
import clsx from 'clsx';

type Tab = 'signin' | 'register';

export default function LoginPage() {
  const router = useRouter();
  const { isLoggedIn, isHydrated, login, createAccount } = useUser();

  const [tab, setTab] = useState<Tab>('signin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isHydrated && isLoggedIn) router.replace('/');
  }, [isHydrated, isLoggedIn, router]);

  const switchTab = (t: Tab) => {
    setTab(t);
    setError('');
    setPassword('');
    setConfirm('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (tab === 'register' && password !== confirm) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 300));

    const result = tab === 'signin'
      ? login(username, password)
      : createAccount(username, password);

    setLoading(false);

    if (result.ok) {
      router.replace('/');
    } else {
      setError(result.error ?? 'Something went wrong');
    }
  };

  if (!isHydrated || isLoggedIn) return null;

  return (
    <>
      {/* Tabs */}
      <div className="flex bg-slate-100 rounded-xl p-1 mb-6">
        {(['signin', 'register'] as Tab[]).map(t => (
          <button
            key={t}
            onClick={() => switchTab(t)}
            className={clsx(
              'flex-1 py-1.5 text-sm font-semibold rounded-lg transition-all',
              tab === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'
            )}
          >
            {t === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Username"
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="yourname"
          autoFocus
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="••••••••"
          suffix={
            <button
              type="button"
              onClick={() => setShowPassword(p => !p)}
              className="text-zinc-400 hover:text-zinc-600 transition-colors"
            >
              {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          }
        />

        {tab === 'register' && (
          <Input
            label="Confirm Password"
            type="password"
            value={confirm}
            onChange={e => setConfirm(e.target.value)}
            placeholder="••••••••"
          />
        )}

        {error && (
          <p className="text-sm text-rose-600 bg-rose-50 rounded-xl px-3 py-2">{error}</p>
        )}

        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={loading}
          disabled={!username.trim() || !password || (tab === 'register' && !confirm)}
          className="w-full"
        >
          {tab === 'signin' ? 'Sign In' : 'Create Account'}
        </Button>

        {tab === 'signin' && (
          <p className="text-center">
            <Link
              href="/forgot-password"
              className="text-xs text-zinc-400 hover:text-zinc-600 transition-colors"
            >
              Forgot password?
            </Link>
          </p>
        )}
      </form>

      <p className="mt-6 text-xs text-zinc-400 text-center">
        Your data stays on your device. No cloud, no tracking.
      </p>
    </>
  );
}
