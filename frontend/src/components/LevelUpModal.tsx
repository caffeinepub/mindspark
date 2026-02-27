import React from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { GlowingText } from './GlowingText';
import { AnimatedButton } from './AnimatedButton';
import { ParticleBurst } from './ParticleBurst';
import { Trophy, Star, ArrowRight, Map } from 'lucide-react';

interface LevelUpModalProps {
  open: boolean;
  newLevel: number;
  onPlayNow: () => void;
  onViewMap: () => void;
}

export function LevelUpModal({ open, newLevel, onPlayNow, onViewMap }: LevelUpModalProps) {
  return (
    <>
      <ParticleBurst trigger={open} />
      <Dialog open={open}>
        <DialogContent
          className="max-w-md border-0 bg-transparent shadow-none p-0"
          onInteractOutside={(e) => e.preventDefault()}
          showCloseButton={false}
        >
          <div
            className="relative rounded-3xl p-8 text-center animate-level-up overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, oklch(0.16 0.03 265), oklch(0.2 0.05 265))',
              border: '2px solid oklch(0.88 0.22 95 / 0.8)',
              boxShadow: '0 0 40px oklch(0.88 0.22 95 / 0.3), 0 0 80px oklch(0.88 0.22 95 / 0.1)',
            }}
          >
            {/* Stars decoration */}
            <div className="absolute top-4 left-6 animate-star-twinkle" style={{ animationDelay: '0s' }}>
              <Star className="w-4 h-4 text-neon-yellow fill-neon-yellow" />
            </div>
            <div className="absolute top-8 right-8 animate-star-twinkle" style={{ animationDelay: '0.5s' }}>
              <Star className="w-3 h-3 text-neon-pink fill-neon-pink" />
            </div>
            <div className="absolute bottom-12 left-8 animate-star-twinkle" style={{ animationDelay: '1s' }}>
              <Star className="w-3 h-3 text-neon-cyan fill-neon-cyan" />
            </div>

            {/* Trophy icon */}
            <div className="flex justify-center mb-4">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center animate-float"
                style={{
                  background: 'linear-gradient(135deg, oklch(0.88 0.22 95 / 0.2), oklch(0.88 0.22 95 / 0.05))',
                  border: '2px solid oklch(0.88 0.22 95 / 0.6)',
                  boxShadow: '0 0 20px oklch(0.88 0.22 95 / 0.4)',
                }}
              >
                <Trophy className="w-10 h-10 text-neon-yellow" />
              </div>
            </div>

            <GlowingText color="yellow" className="text-4xl block mb-2">
              LEVEL UP!
            </GlowingText>

            <p className="text-muted-foreground mb-2 font-semibold">You've unlocked</p>

            <div
              className="inline-block px-6 py-2 rounded-full mb-6 font-orbitron font-bold text-2xl text-neon-green glow-green"
              style={{
                background: 'oklch(0.82 0.22 145 / 0.1)',
                border: '1px solid oklch(0.82 0.22 145 / 0.5)',
              }}
            >
              Level {newLevel}
            </div>

            <p className="text-foreground/70 text-sm mb-6">
              New challenges await! Keep training your brain! 🧠
            </p>

            <div className="flex gap-3 justify-center">
              <AnimatedButton variant="yellow" size="md" onClick={onPlayNow} className="flex items-center gap-2">
                Play Now <ArrowRight className="w-4 h-4" />
              </AnimatedButton>
              <AnimatedButton variant="ghost" size="md" onClick={onViewMap} className="flex items-center gap-2">
                <Map className="w-4 h-4" /> Level Map
              </AnimatedButton>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
