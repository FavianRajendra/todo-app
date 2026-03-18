'use client';

import { forwardRef } from 'react';
import clsx from 'clsx';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'prefix' | 'suffix'> {
  label?: string;
  hint?: string;
  error?: string;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, hint, error, prefix, suffix, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-[10px] font-semibold text-zinc-500 uppercase tracking-widest">
            {label}
          </label>
        )}
        <div className={clsx(
          'flex items-center gap-2 px-3 py-2.5 rounded-xl border bg-white transition-all duration-150',
          error
            ? 'border-rose-300 ring-1 ring-rose-300/50'
            : 'border-zinc-200 focus-within:border-zinc-400 focus-within:ring-1 focus-within:ring-zinc-400/30'
        )}>
          {prefix && <span className="text-zinc-400 flex-shrink-0 text-sm">{prefix}</span>}
          <input
            ref={ref}
            className={clsx(
              'flex-1 text-sm text-zinc-900 placeholder:text-zinc-300 outline-none bg-transparent',
              className
            )}
            {...props}
          />
          {suffix && <span className="text-zinc-400 flex-shrink-0 text-sm">{suffix}</span>}
        </div>
        {(hint || error) && (
          <p className={clsx('text-xs', error ? 'text-rose-500' : 'text-zinc-400')}>
            {error || hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
