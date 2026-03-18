'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useUser } from '@/src/hooks/useUser';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/Input';

type Step = 'username' | 'password' | 'done';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { usernameExists, resetPassword } = useUser();

  const [step, setStep] = useState<Step>('username');
  const [username, setUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUsernameSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 300));
    setLoading(false);

    if (!usernameExists(username)) {
      setError('No account found with that username');
      return;
    }
    setStep('password');
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 300));

    const result = resetPassword(username, newPassword);
    setLoading(false);

    if (result.ok) {
      setStep('done');
      setTimeout(() => router.replace('/login'), 2000);
    } else {
      setError(result.error ?? 'Something went wrong');
    }
  };

  return (
    <>
      <div className="mb-6">
        <Link href="/login" className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-600 transition-colors mb-4">
          <ArrowLeft size={12} />
          Back to sign in
        </Link>
        <h1 className="text-base font-semibold text-zinc-900">
          {step === 'done' ? 'Password reset!' : 'Reset your password'}
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          {step === 'username' && 'Enter your username to continue'}
          {step === 'password' && `Set a new password for ${username}`}
          {step === 'done' && 'Redirecting you to sign in...'}
        </p>
      </div>

      {step === 'username' && (
        <form onSubmit={handleUsernameSubmit} className="space-y-4">
          <Input
            label="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="yourname"
            autoFocus
          />
          {error && <p className="text-sm text-rose-600 bg-rose-50 rounded-xl px-3 py-2">{error}</p>}
          <Button type="submit" variant="primary" size="md" isLoading={loading} disabled={!username.trim()} className="w-full">
            Continue
          </Button>
        </form>
      )}

      {step === 'password' && (
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <Input
            label="New Password"
            type="password"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            placeholder="••••••••"
            autoFocus
          />
          <Input
            label="Confirm Password"
            type="password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
          />
          {error && <p className="text-sm text-rose-600 bg-rose-50 rounded-xl px-3 py-2">{error}</p>}
          <Button type="submit" variant="primary" size="md" isLoading={loading} disabled={!newPassword || !confirmPassword} className="w-full">
            Reset Password
          </Button>
        </form>
      )}

      {step === 'done' && (
        <div className="text-center py-4">
          <div className="text-4xl mb-3">✅</div>
          <p className="text-sm text-zinc-600">Your password has been updated.</p>
        </div>
      )}
    </>
  );
}
