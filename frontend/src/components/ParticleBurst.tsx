import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  tx: number;
  ty: number;
  color: string;
  size: number;
  duration: number;
}

interface ParticleBurstProps {
  trigger: boolean;
  onComplete?: () => void;
}

const COLORS = [
  'oklch(0.82 0.22 145)',
  'oklch(0.75 0.25 330)',
  'oklch(0.78 0.2 200)',
  'oklch(0.88 0.22 95)',
  'oklch(0.85 0.2 60)',
];

export function ParticleBurst({ trigger, onComplete }: ParticleBurstProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (!trigger) return;

    const newParticles: Particle[] = Array.from({ length: 30 }, (_, i) => {
      const angle = (i / 30) * Math.PI * 2 + Math.random() * 0.5;
      const distance = 80 + Math.random() * 120;
      return {
        id: i,
        x: 50,
        y: 50,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 4 + Math.random() * 8,
        duration: 600 + Math.random() * 400,
      };
    });

    setParticles(newParticles);

    const timer = setTimeout(() => {
      setParticles([]);
      onComplete?.();
    }, 1200);

    return () => clearTimeout(timer);
  }, [trigger]);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
      <div className="relative w-0 h-0">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              left: -p.size / 2,
              top: -p.size / 2,
              animation: `particle-burst ${p.duration}ms ease-out forwards`,
              '--tx': `${p.tx}px`,
              '--ty': `${p.ty}px`,
            } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
