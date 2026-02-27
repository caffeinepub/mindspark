export const TOTAL_LEVELS = 10;

// Points required to unlock each level (index = level number, value = points needed)
export const LEVEL_THRESHOLDS: Record<number, number> = {
  1: 0,
  2: 50,
  3: 120,
  4: 220,
  5: 350,
  6: 520,
  7: 730,
  8: 990,
  9: 1300,
  10: 1700,
};

export function getLevelThreshold(level: number): number {
  return LEVEL_THRESHOLDS[level] ?? 9999;
}

export function getNextLevelThreshold(currentLevel: number): number {
  return LEVEL_THRESHOLDS[currentLevel + 1] ?? 9999;
}

export function getLevelProgress(totalPoints: number, currentLevel: number): number {
  const currentThreshold = getLevelThreshold(currentLevel);
  const nextThreshold = getNextLevelThreshold(currentLevel);
  if (nextThreshold === 9999) return 100;
  const range = nextThreshold - currentThreshold;
  const progress = totalPoints - currentThreshold;
  return Math.min(100, Math.max(0, (progress / range) * 100));
}

export function canAdvanceLevel(totalPoints: number, currentLevel: number): boolean {
  const nextThreshold = getNextLevelThreshold(currentLevel);
  return totalPoints >= nextThreshold && currentLevel < TOTAL_LEVELS;
}

export function getLevelColor(level: number): string {
  const colors = [
    'neon-green',
    'neon-cyan',
    'neon-pink',
    'neon-yellow',
    'neon-green',
    'neon-cyan',
    'neon-pink',
    'neon-yellow',
    'neon-green',
    'neon-pink',
  ];
  return colors[(level - 1) % colors.length];
}
