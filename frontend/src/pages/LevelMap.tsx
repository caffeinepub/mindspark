import React from 'react';
import { Lock, Star, Trophy, ArrowRight, CheckCircle } from 'lucide-react';
import { GlowingText } from '@/components/GlowingText';
import { AnimatedButton } from '@/components/AnimatedButton';
import { usePlayerState } from '@/hooks/useQueries';
import { TOTAL_LEVELS, getLevelThreshold, canAdvanceLevel } from '@/utils/levelThresholds';
import { cn } from '@/lib/utils';

interface LevelMapProps {
  onPlayLevel: (level: number) => void;
  onNavigate: (page: 'home' | 'play' | 'levels') => void;
}

const LEVEL_ICONS = ['🧮', '🔢', '🧩', '🎯', '⚡', '🌟', '🔥', '💎', '🚀', '🏆'];
const LEVEL_NAMES = [
  'Spark', 'Ignite', 'Blaze', 'Surge', 'Storm',
  'Nova', 'Inferno', 'Crystal', 'Orbit', 'Apex'
];

export function LevelMap({ onPlayLevel, onNavigate }: LevelMapProps) {
  const { data: playerState, isLoading } = usePlayerState();

  const totalPoints = playerState ? Number(playerState.totalPoints) : 0;
  const currentLevel = playerState ? Number(playerState.currentLevel) : 1;

  const isLevelUnlocked = (level: number) => {
    return totalPoints >= getLevelThreshold(level);
  };

  const isCurrentLevel = (level: number) => level === currentLevel;

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(ellipse at 30% 50%, oklch(0.75 0.25 330 / 0.05) 0%, transparent 50%), radial-gradient(ellipse at 70% 20%, oklch(0.78 0.2 200 / 0.05) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-10 animate-slide-up">
          <GlowingText color="pink" as="h1" className="text-4xl mb-2">
            LEVEL MAP
          </GlowingText>
          <p className="text-muted-foreground font-semibold">
            {isLoading ? 'Loading...' : `${totalPoints} points earned • Level ${currentLevel} active`}
          </p>
        </div>

        {/* Level grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-8">
          {Array.from({ length: TOTAL_LEVELS }, (_, i) => i + 1).map((level) => {
            const unlocked = isLevelUnlocked(level);
            const current = isCurrentLevel(level);
            const threshold = getLevelThreshold(level);
            const icon = LEVEL_ICONS[level - 1];
            const name = LEVEL_NAMES[level - 1];

            return (
              <LevelNode
                key={level}
                level={level}
                name={name}
                icon={icon}
                unlocked={unlocked}
                current={current}
                threshold={threshold}
                totalPoints={totalPoints}
                onPlay={() => {
                  onPlayLevel(level);
                  onNavigate('play');
                }}
              />
            );
          })}
        </div>

        {/* Legend */}
        <div
          className="rounded-2xl p-5 animate-slide-up"
          style={{
            background: 'oklch(0.16 0.03 265)',
            border: '1px solid oklch(0.28 0.05 265)',
          }}
        >
          <h3 className="font-orbitron font-bold text-sm text-muted-foreground mb-4 text-center">LEGEND</h3>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-neon-green" style={{ boxShadow: '0 0 8px oklch(0.82 0.22 145)' }} />
              <span className="text-muted-foreground">Current Level</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-neon-cyan" style={{ boxShadow: '0 0 8px oklch(0.78 0.2 200)' }} />
              <span className="text-muted-foreground">Unlocked</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-secondary" />
              <span className="text-muted-foreground">Locked</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-6">
          <AnimatedButton variant="green" size="lg" onClick={() => onNavigate('play')} className="flex items-center gap-2 mx-auto">
            Continue Playing <ArrowRight className="w-5 h-5" />
          </AnimatedButton>
        </div>
      </div>
    </main>
  );
}

function LevelNode({
  level, name, icon, unlocked, current, threshold, totalPoints, onPlay
}: {
  level: number;
  name: string;
  icon: string;
  unlocked: boolean;
  current: boolean;
  threshold: number;
  totalPoints: number;
  onPlay: () => void;
}) {
  const borderColor = current
    ? 'oklch(0.82 0.22 145)'
    : unlocked
    ? 'oklch(0.78 0.2 200 / 0.5)'
    : 'oklch(0.28 0.05 265)';

  const bgColor = current
    ? 'oklch(0.82 0.22 145 / 0.12)'
    : unlocked
    ? 'oklch(0.78 0.2 200 / 0.06)'
    : 'oklch(0.16 0.03 265)';

  const glowStyle = current
    ? { boxShadow: '0 0 20px oklch(0.82 0.22 145 / 0.4)' }
    : unlocked
    ? { boxShadow: '0 0 10px oklch(0.78 0.2 200 / 0.2)' }
    : {};

  return (
    <button
      onClick={unlocked ? onPlay : undefined}
      disabled={!unlocked}
      className={cn(
        'relative rounded-2xl p-4 text-center transition-all duration-300 group',
        unlocked ? 'cursor-pointer hover:scale-105 hover:-translate-y-1' : 'cursor-not-allowed opacity-50',
        current && 'animate-pulse-glow'
      )}
      style={{
        background: bgColor,
        border: `2px solid ${borderColor}`,
        ...glowStyle,
      }}
    >
      {/* Current indicator */}
      {current && (
        <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-neon-green flex items-center justify-center"
          style={{ boxShadow: '0 0 8px oklch(0.82 0.22 145)' }}>
          <Star className="w-3 h-3 text-navy fill-navy" />
        </div>
      )}

      {/* Lock icon for locked levels */}
      {!unlocked && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-navy/50 z-10">
          <Lock className="w-6 h-6 text-muted-foreground" />
        </div>
      )}

      <div className="text-3xl mb-2">{icon}</div>
      <div className={cn(
        'font-orbitron font-bold text-lg mb-0.5',
        current ? 'text-neon-green glow-green' : unlocked ? 'text-neon-cyan' : 'text-muted-foreground'
      )}>
        {level}
      </div>
      <div className="text-xs font-semibold text-muted-foreground mb-2">{name}</div>

      {unlocked ? (
        <div className="flex items-center justify-center gap-1">
          <CheckCircle className="w-3 h-3 text-neon-cyan" />
          <span className="text-xs text-neon-cyan font-semibold">Unlocked</span>
        </div>
      ) : (
        <div className="text-xs text-muted-foreground">{threshold} pts</div>
      )}

      {/* Hover play button */}
      {unlocked && (
        <div className="absolute inset-0 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-navy/70">
          <div className="flex items-center gap-1 text-neon-green font-bold text-sm">
            Play <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      )}
    </button>
  );
}
