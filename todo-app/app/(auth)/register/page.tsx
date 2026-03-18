'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Input } from '@/src/components/ui/Input';
import { Button } from '@/src/components/ui/button';
import { useUser } from '@/src/hooks/useUser';

interface FormErrors {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const EMPTY_ERRORS: FormErrors = { name: '', email: '', password: '', confirmPassword: '' };

export default function RegisterPage() {
  const router = useRouter();
  const { createAccount } = useUser();

  const [name, setName]                       = useState('');
  const [email, setEmail]                     = useState('');
  const [password, setPassword]               = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading]             = useState(false);
  const [errors, setErrors]                   = useState<FormErrors>(EMPTY_ERRORS);
  const [formError, setFormError]             = useState('');

  const clearError = (field: keyof FormErrors) =>
    setErrors(prev => ({ ...prev, [field]: '' }));

  const validate = (): boolean => {
    const next: FormErrors = { ...EMPTY_ERRORS };

    if (!name.trim())                         next.name = 'Name is required';
    if (!email.trim())                        next.email = 'Email is required';
    if (!password)                            next.password = 'Password is required';
    else if (password.length < 6)             next.password = 'Password must be at least 6 characters';
    if (!confirmPassword)                     next.confirmPassword = 'Please confirm your password';
    else if (confirmPassword !== password)    next.confirmPassword = 'Passwords do not match';

    setErrors(next);
    return Object.values(next).every(v => v === '');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!validate()) return;

    setIsLoading(true);
    setTimeout(() => {
      const result = createAccount(name, email, password);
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
        <h1 className="text-xl font-bold text-slate-900">Create an account</h1>
        <p className="mt-1 text-sm text-slate-500">Fill in your details to get started</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          label="Name"
          type="text"
          placeholder="John Doe"
          autoFocus
          autoComplete="name"
          value={name}
          onChange={e => { setName(e.target.value); clearError('name'); setFormError(''); }}
          error={errors.name}
        />

        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={e => { setEmail(e.target.value); clearError('email'); setFormError(''); }}
          error={errors.email}
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          value={password}
          onChange={e => { setPassword(e.target.value); clearError('password'); setFormError(''); }}
          error={errors.password}
          hint={!errors.password ? 'At least 6 characters' : undefined}
        />

        <Input
          label="Confirm Password"
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={e => { setConfirmPassword(e.target.value); clearError('confirmPassword'); setFormError(''); }}
          error={errors.confirmPassword}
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
          Create Account
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-500">
        Already have an account?{' '}
        <Link href="/login" className="text-primary-600 hover:underline font-medium">
          Sign in
        </Link>
      </p>
    </>
  );
}
