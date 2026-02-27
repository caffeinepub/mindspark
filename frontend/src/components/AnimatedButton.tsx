import React from 'react';
import { cn } from '@/lib/utils';

interface AnimatedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'green' | 'pink' | 'cyan' | 'yellow' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  loading?: boolean;
}

export function AnimatedButton({
  variant = 'green',
  size = 'md',
  children,
  className,
  loading,
  disabled,
  ...props
}: AnimatedButtonProps) {
  const variantStyles = {
    green: 'bg-neon-green text-navy hover:shadow-neon-green border-neon-green',
    pink: 'bg-neon-pink text-navy hover:shadow-neon-pink border-neon-pink',
    cyan: 'bg-neon-cyan text-navy hover:shadow-neon-cyan border-neon-cyan',
    yellow: 'bg-neon-yellow text-navy hover:shadow-neon-yellow border-neon-yellow',
    ghost: 'bg-transparent text-foreground border-border hover:border-neon-green hover:text-neon-green',
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={cn(
        'relative font-bold rounded-xl border-2 transition-all duration-200',
        'active:scale-95 hover:scale-105 hover:-translate-y-0.5',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-y-0',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          {children}
        </span>
      ) : children}
    </button>
  );
}
