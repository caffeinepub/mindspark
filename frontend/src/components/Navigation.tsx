import React from 'react';
import { cn } from '@/lib/utils';
import { Brain, Map, Home, Zap } from 'lucide-react';

interface NavigationProps {
  currentPage: 'home' | 'play' | 'levels';
  onNavigate: (page: 'home' | 'play' | 'levels') => void;
  totalPoints?: number;
  currentLevel?: number;
}

export function Navigation({ currentPage, onNavigate, totalPoints = 0, currentLevel = 1 }: NavigationProps) {
  return (
    <header className="sticky top-0 z-40 w-full" style={{
      background: 'oklch(0.12 0.02 265 / 0.95)',
      borderBottom: '1px solid oklch(0.28 0.05 265)',
      backdropFilter: 'blur(12px)',
    }}>
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, oklch(0.82 0.22 145), oklch(0.78 0.2 200))' }}>
            <Brain className="w-5 h-5 text-navy" />
          </div>
          <span className="font-orbitron font-bold text-lg text-neon-green glow-green hidden sm:block">
            MINDSPARK
          </span>
        </button>

        {/* Nav links */}
        <nav className="flex items-center gap-1">
          <NavButton
            icon={<Home className="w-4 h-4" />}
            label="Home"
            active={currentPage === 'home'}
            onClick={() => onNavigate('home')}
          />
          <NavButton
            icon={<Brain className="w-4 h-4" />}
            label="Play"
            active={currentPage === 'play'}
            onClick={() => onNavigate('play')}
          />
          <NavButton
            icon={<Map className="w-4 h-4" />}
            label="Levels"
            active={currentPage === 'levels'}
            onClick={() => onNavigate('levels')}
          />
        </nav>

        {/* Points display */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{
              background: 'oklch(0.88 0.22 95 / 0.1)',
              border: '1px solid oklch(0.88 0.22 95 / 0.3)',
            }}>
            <Zap className="w-3.5 h-3.5 text-neon-yellow fill-neon-yellow" />
            <span className="font-orbitron font-bold text-neon-yellow text-sm">{totalPoints}</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{
              background: 'oklch(0.82 0.22 145 / 0.1)',
              border: '1px solid oklch(0.82 0.22 145 / 0.3)',
            }}>
            <span className="font-orbitron font-bold text-neon-green text-sm">Lv.{currentLevel}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavButton({ icon, label, active, onClick }: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200',
        active
          ? 'text-neon-green bg-neon-green/10'
          : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
      )}
    >
      {icon}
      <span className="hidden sm:block">{label}</span>
    </button>
  );
}
