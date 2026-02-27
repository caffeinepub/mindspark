import React from 'react';
import { Brain, Zap, Trophy, Star, ArrowRight, RefreshCw } from 'lucide-react';
import { GlowingText } from '@/components/GlowingText';
import { AnimatedButton } from '@/components/AnimatedButton';
import { PointsCounter } from '@/components/PointsCounter';
import { ProgressBar } from '@/components/ProgressBar';
import { usePlayerState } from '@/hooks/useQueries';
import { TOTAL_LEVELS, getLevelThreshold } from '@/utils/levelThresholds';

interface HomeProps {
  onStartGame: () => void;
  onViewLevels: () => void;
}

export function Home({ onStartGame, onViewLevels }: HomeProps) {
  const { data: playerState, isLoading, error, refetch } = usePlayerState();

  const totalPoints = playerState ? Number(playerState.totalPoints) : 0;
  const currentLevel = playerState ? Number(playerState.currentLevel) : 1;

  const stats = [
    { label: 'Current Level', value: currentLevel, icon: <Trophy className="w-5 h-5 text-neon-yellow" />, color: 'yellow' as const },
    { label: 'Total Points', value: totalPoints, icon: <Zap className="w-5 h-5 text-neon-green" />, color: 'green' as const },
    { label: 'Questions Done', value: playerState ? playerState.answeredQuestions.length : 0, icon: <Brain className="w-5 h-5 text-neon-cyan" />, color: 'cyan' as const },
  ];

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/assets/generated/game-bg.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.15,
        }}
      />
      <div className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, oklch(0.82 0.22 145 / 0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 80%, oklch(0.75 0.25 330 / 0.06) 0%, transparent 50%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-12">
        {/* Hero section */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="flex justify-center mb-6">
            <div className="relative animate-float">
              <img
                src="/assets/generated/mindspark-logo.dim_256x256.png"
                alt="Mindspark Logo"
                className="w-28 h-28 rounded-3xl object-cover"
                style={{ boxShadow: '0 0 30px oklch(0.82 0.22 145 / 0.5), 0 0 60px oklch(0.82 0.22 145 / 0.2)' }}
              />
              <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-neon-yellow flex items-center justify-center animate-pulse-glow">
                <Zap className="w-4 h-4 text-navy fill-navy" />
              </div>
            </div>
          </div>

          <GlowingText color="green" as="h1" className="text-5xl sm:text-6xl mb-3">
            MINDSPARK
          </GlowingText>
          <p className="text-muted-foreground text-lg font-semibold mb-2">
            Train Your Brain. Level Up Your Mind.
          </p>
          <p className="text-foreground/50 text-sm max-w-md mx-auto">
            Solve math challenges and brain teasers to earn points and unlock new levels!
          </p>
        </div>

        {/* Stats cards */}
        {isLoading ? (
          <div className="flex justify-center mb-10">
            <div className="flex items-center gap-3 text-muted-foreground">
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span>Loading your progress...</span>
            </div>
          </div>
        ) : error ? (
          <div className="text-center mb-10">
            <p className="text-destructive mb-3">Failed to load player data</p>
            <AnimatedButton variant="ghost" size="sm" onClick={() => refetch()}>
              Try Again
            </AnimatedButton>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-4 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              {stats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>

            {/* Progress bar */}
            <div
              className="rounded-2xl p-5 mb-8 animate-slide-up"
              style={{
                background: 'oklch(0.16 0.03 265)',
                border: '1px solid oklch(0.28 0.05 265)',
                animationDelay: '0.2s',
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <PointsCounter points={totalPoints} className="text-lg" />
                <span className="text-muted-foreground text-sm">
                  {currentLevel < TOTAL_LEVELS ? `Next level at ${getLevelThreshold(currentLevel + 1)} pts` : '🏆 Max Level!'}
                </span>
              </div>
              <ProgressBar totalPoints={totalPoints} currentLevel={currentLevel} />
            </div>
          </>
        )}

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <AnimatedButton variant="green" size="lg" onClick={onStartGame} className="flex items-center gap-2 justify-center">
            <Brain className="w-5 h-5" />
            Start Playing
            <ArrowRight className="w-5 h-5" />
          </AnimatedButton>
          <AnimatedButton variant="ghost" size="lg" onClick={onViewLevels} className="flex items-center gap-2 justify-center">
            <Trophy className="w-5 h-5" />
            View Levels
          </AnimatedButton>
        </div>

        {/* How to play */}
        <div
          className="mt-12 rounded-2xl p-6 animate-slide-up"
          style={{
            background: 'oklch(0.16 0.03 265)',
            border: '1px solid oklch(0.28 0.05 265)',
            animationDelay: '0.4s',
          }}
        >
          <h3 className="font-orbitron font-bold text-center mb-4 text-foreground/80">HOW TO PLAY</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { step: '1', title: 'Answer Questions', desc: 'Solve math problems and brain teasers', icon: '🧠' },
              { step: '2', title: 'Earn Points', desc: 'Get points for every correct answer', icon: '⚡' },
              { step: '3', title: 'Level Up', desc: 'Unlock new levels as you accumulate points', icon: '🏆' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="font-bold text-foreground mb-1">{item.title}</div>
                <div className="text-muted-foreground text-sm">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

function StatCard({ label, value, icon, color }: {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: 'green' | 'pink' | 'cyan' | 'yellow';
}) {
  const borderColor = {
    green: 'oklch(0.82 0.22 145 / 0.3)',
    pink: 'oklch(0.75 0.25 330 / 0.3)',
    cyan: 'oklch(0.78 0.2 200 / 0.3)',
    yellow: 'oklch(0.88 0.22 95 / 0.3)',
  }[color];

  const textColor = {
    green: 'text-neon-green glow-green',
    pink: 'text-neon-pink glow-pink',
    cyan: 'text-neon-cyan glow-cyan',
    yellow: 'text-neon-yellow glow-yellow',
  }[color];

  return (
    <div
      className="rounded-2xl p-4 text-center"
      style={{
        background: 'oklch(0.16 0.03 265)',
        border: `1px solid ${borderColor}`,
      }}
    >
      <div className="flex justify-center mb-2">{icon}</div>
      <div className={`font-orbitron font-bold text-2xl ${textColor}`}>{value}</div>
      <div className="text-muted-foreground text-xs mt-1 font-medium">{label}</div>
    </div>
  );
}
