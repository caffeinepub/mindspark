import React, { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Home } from '@/pages/Home';
import { Question } from '@/pages/Question';
import { LevelMap } from '@/pages/LevelMap';
import { usePlayerState } from '@/hooks/useQueries';
import { Heart } from 'lucide-react';

type Page = 'home' | 'play' | 'levels';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const { data: playerState } = usePlayerState();

  const totalPoints = playerState ? Number(playerState.totalPoints) : 0;
  const currentLevel = playerState ? Number(playerState.currentLevel) : 1;

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
  };

  const handlePlayLevel = (level: number) => {
    // Level selection from map - navigate to play
    setCurrentPage('play');
  };

  const appId = typeof window !== 'undefined' ? encodeURIComponent(window.location.hostname) : 'mindspark-app';

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'oklch(0.12 0.02 265)' }}>
      <Navigation
        currentPage={currentPage}
        onNavigate={handleNavigate}
        totalPoints={totalPoints}
        currentLevel={currentLevel}
      />

      <div className="flex-1">
        {currentPage === 'home' && (
          <Home
            onStartGame={() => handleNavigate('play')}
            onViewLevels={() => handleNavigate('levels')}
          />
        )}
        {currentPage === 'play' && (
          <Question onNavigate={handleNavigate} />
        )}
        {currentPage === 'levels' && (
          <LevelMap
            onPlayLevel={handlePlayLevel}
            onNavigate={handleNavigate}
          />
        )}
      </div>

      {/* Footer */}
      <footer
        className="py-4 px-6 text-center text-sm text-muted-foreground"
        style={{ borderTop: '1px solid oklch(0.28 0.05 265)' }}
      >
        <p className="flex items-center justify-center gap-1.5">
          <span>© {new Date().getFullYear()} Mindspark. Built with</span>
          <Heart className="w-3.5 h-3.5 text-neon-pink fill-neon-pink" />
          <span>using</span>
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neon-cyan hover:text-neon-green transition-colors font-semibold"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
