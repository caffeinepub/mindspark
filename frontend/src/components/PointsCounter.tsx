import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { Zap } from 'lucide-react';

interface PointsCounterProps {
  points: number;
  className?: string;
}

export function PointsCounter({ points, className }: PointsCounterProps) {
  const [displayPoints, setDisplayPoints] = useState(points);
  const [animating, setAnimating] = useState(false);
  const prevPoints = useRef(points);

  useEffect(() => {
    if (points !== prevPoints.current) {
      setAnimating(true);
      const diff = points - prevPoints.current;
      const steps = 20;
      const stepValue = diff / steps;
      let current = prevPoints.current;
      let step = 0;

      const interval = setInterval(() => {
        step++;
        current += stepValue;
        setDisplayPoints(Math.round(current));
        if (step >= steps) {
          setDisplayPoints(points);
          clearInterval(interval);
          setTimeout(() => setAnimating(false), 200);
        }
      }, 20);

      prevPoints.current = points;
      return () => clearInterval(interval);
    }
  }, [points]);

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Zap className="w-5 h-5 text-neon-yellow fill-neon-yellow" />
      <span
        className={cn(
          'font-orbitron font-bold text-neon-yellow tabular-nums',
          animating && 'animate-count-up'
        )}
      >
        {displayPoints.toLocaleString()}
      </span>
      <span className="text-muted-foreground text-sm font-medium">pts</span>
    </div>
  );
}
