import React from 'react';
import { cn } from '@/lib/utils';
import { getLevelProgress, getNextLevelThreshold } from '@/utils/levelThresholds';

interface ProgressBarProps {
  totalPoints: number;
  currentLevel: number;
  className?: string;
  showLabel?: boolean;
}

export function ProgressBar({ totalPoints, currentLevel, className, showLabel = true }: ProgressBarProps) {
  const progress = getLevelProgress(totalPoints, currentLevel);
  const nextThreshold = getNextLevelThreshold(currentLevel);
  const isMaxLevel = nextThreshold === 9999;

  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1.5 text-xs text-muted-foreground">
          <span className="font-semibold">Level {currentLevel} Progress</span>
          {!isMaxLevel && (
            <span>{totalPoints} / {nextThreshold} pts</span>
          )}
          {isMaxLevel && <span className="text-neon-yellow glow-yellow">MAX LEVEL!</span>}
        </div>
      )}
      <div className="h-3 bg-secondary rounded-full overflow-hidden relative">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out relative"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, oklch(0.82 0.22 145), oklch(0.78 0.2 200))',
            boxShadow: '0 0 8px oklch(0.82 0.22 145 / 0.6)',
          }}
        >
          <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse-glow" />
        </div>
      </div>
    </div>
  );
}
