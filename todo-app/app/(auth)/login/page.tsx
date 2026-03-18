'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Input } from '@/src/components/ui/Input';
import { Button } from '@/src/components/ui/button';
import { useUser } from '@/src/hooks/useUser';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useUser();

  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [emailError, setEmailError]       = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [formError, setFormError]         = useState('');

  const validate = () => {
    let valid = true;
    if (!email.trim())  { setEmailError('Email is required');    valid = false; } else setEmailError('');
    if (!password)      { setPasswordError('Password is required'); valid = false; } else setPasswordError('');
    return valid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    setIsLoading(true);
    setTimeout(() => {
      const result = login(email, password);
      setIsLoading(false);
      if (result.ok) {
        router.push('/dashboard');
      } else {
        setFormError(result.error ?? 'Something went wrong');
      }
    }, 1000);
  };

  return (
    <>
      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-900">Sign in</h1>
        <p className="mt-1 text-sm text-slate-500">Enter your credentials to continue</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoFocus
          autoComplete="email"
          value={email}
          onChange={e => { setEmail(e.target.value); if (emailError) setEmailError(''); setFormError(''); }}
          error={emailError}
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          value={password}
          onChange={e => { setPassword(e.target.value); if (passwordError) setPasswordError(''); setFormError(''); }}
          error={passwordError}
        />

        {formError && (
          <p className="text-sm text-rose-600 bg-rose-50 border border-rose-100 rounded-xl px-3 py-2">
            {formError}
          </p>
        )}

        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={isLoading}
          className="w-full"
        >
          Sign In
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-500">
        Don&apos;t have an account?{' '}
        <Link href="/register" className="text-primary-600 hover:underline font-medium">
          Sign up
        </Link>
      </p>
    </>
  );
}
