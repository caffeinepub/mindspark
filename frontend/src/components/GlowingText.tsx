import React from 'react';
import { cn } from '@/lib/utils';

interface GlowingTextProps {
  children: React.ReactNode;
  color?: 'green' | 'pink' | 'cyan' | 'yellow';
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
}

export function GlowingText({ children, color = 'green', className, as: Tag = 'span' }: GlowingTextProps) {
  const glowClass = {
    green: 'glow-green text-neon-green',
    pink: 'glow-pink text-neon-pink',
    cyan: 'glow-cyan text-neon-cyan',
    yellow: 'glow-yellow text-neon-yellow',
  }[color];

  return (
    <Tag className={cn(glowClass, 'font-orbitron font-bold', className)}>
      {children}
    </Tag>
  );
}
