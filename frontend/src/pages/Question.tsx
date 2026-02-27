import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Brain, Clock, CheckCircle, XCircle, ArrowRight, RefreshCw } from 'lucide-react';
import { GlowingText } from '@/components/GlowingText';
import { AnimatedButton } from '@/components/AnimatedButton';
import { PointsCounter } from '@/components/PointsCounter';
import { ProgressBar } from '@/components/ProgressBar';
import { ParticleBurst } from '@/components/ParticleBurst';
import { LevelUpModal } from '@/components/LevelUpModal';
import { usePlayerState, useQuestion, useSubmitAnswer, useAdvanceLevel } from '@/hooks/useQueries';
import { canAdvanceLevel } from '@/utils/levelThresholds';
import { cn } from '@/lib/utils';

const TIMER_SECONDS = 30;

interface QuestionProps {
  onNavigate: (page: 'home' | 'play' | 'levels') => void;
}

type GamePhase = 'playing' | 'correct' | 'wrong' | 'timeout';

export function Question({ onNavigate }: QuestionProps) {
  const { data: playerState, isLoading: playerLoading } = usePlayerState();
  const currentLevel = playerState ? Number(playerState.currentLevel) : 1;
  const totalPoints = playerState ? Number(playerState.totalPoints) : 0;

  const { data: question, isLoading: questionLoading, refetch: refetchQuestion } = useQuestion(currentLevel);

  const submitAnswer = useSubmitAnswer();
  const advanceLevel = useAdvanceLevel();

  const [answer, setAnswer] = useState('');
  const [phase, setPhase] = useState<GamePhase>('playing');
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [lastResult, setLastResult] = useState<{ correct: boolean; pointsEarned: number; correctAnswer: string } | null>(null);
  const [showParticles, setShowParticles] = useState(false);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [newLevel, setNewLevel] = useState(1);
  const [inputShake, setInputShake] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    stopTimer();
    setTimeLeft(TIMER_SECONDS);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          stopTimer();
          setPhase('timeout');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [stopTimer]);

  useEffect(() => {
    if (phase === 'playing' && question) {
      startTimer();
      inputRef.current?.focus();
    }
    return stopTimer;
  }, [phase, question, startTimer, stopTimer]);

  const handleSubmit = async () => {
    if (!question || !answer.trim() || phase !== 'playing') return;

    stopTimer();

    try {
      const result = await submitAnswer.mutateAsync({
        questionId: question.id,
        answer: answer.trim(),
      });

      const isCorrect = result.correct;
      const pointsEarned = Number(result.pointsEarned);

      setLastResult({
        correct: isCorrect,
        pointsEarned,
        correctAnswer: question.answer,
      });

      if (isCorrect) {
        setPhase('correct');
        setShowParticles(true);

        // Check if level up is possible
        const newTotalPoints = totalPoints + pointsEarned;
        if (canAdvanceLevel(newTotalPoints, currentLevel)) {
          setTimeout(async () => {
            const nextLevel = await advanceLevel.mutateAsync();
            setNewLevel(Number(nextLevel));
            setShowLevelUp(true);
          }, 800);
        }
      } else {
        setPhase('wrong');
        setInputShake(true);
        setTimeout(() => setInputShake(false), 500);
      }
    } catch (err) {
      console.error('Submit error:', err);
    }
  };

  const handleNextQuestion = () => {
    setAnswer('');
    setPhase('playing');
    setLastResult(null);
    setShowParticles(false);
    refetchQuestion();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && phase === 'playing') {
      handleSubmit();
    }
  };

  const isLoading = playerLoading || questionLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-10 h-10 text-neon-green animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground font-semibold">Loading challenge...</p>
        </div>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">No question available for this level.</p>
          <AnimatedButton variant="green" onClick={() => onNavigate('home')}>Go Home</AnimatedButton>
        </div>
      </div>
    );
  }

  const timerPercent = (timeLeft / TIMER_SECONDS) * 100;
  const timerColor = timeLeft > 15 ? 'oklch(0.82 0.22 145)' : timeLeft > 8 ? 'oklch(0.88 0.22 95)' : 'oklch(0.65 0.25 25)';

  return (
    <main className="min-h-screen relative overflow-hidden">
      <ParticleBurst trigger={showParticles} onComplete={() => setShowParticles(false)} />
      <LevelUpModal
        open={showLevelUp}
        newLevel={newLevel}
        onPlayNow={() => {
          setShowLevelUp(false);
          handleNextQuestion();
        }}
        onViewMap={() => {
          setShowLevelUp(false);
          onNavigate('levels');
        }}
      />

      {/* Background glow */}
      <div className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 30%, oklch(0.82 0.22 145 / 0.05) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-8">
        {/* Header stats */}
        <div
          className="rounded-2xl p-4 mb-6"
          style={{
            background: 'oklch(0.16 0.03 265)',
            border: '1px solid oklch(0.28 0.05 265)',
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-neon-cyan" />
              <span className="font-orbitron font-bold text-neon-cyan text-sm">LEVEL {currentLevel}</span>
            </div>
            <PointsCounter points={totalPoints} />
          </div>
          <ProgressBar totalPoints={totalPoints} currentLevel={currentLevel} showLabel={false} />
        </div>

        {/* Timer */}
        <div className="flex items-center justify-between mb-6">
          <GlowingText color="cyan" className="text-sm">CHALLENGE</GlowingText>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" style={{ color: timerColor }} />
            <div className="relative w-32 h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000"
                style={{
                  width: `${timerPercent}%`,
                  backgroundColor: timerColor,
                  boxShadow: `0 0 8px ${timerColor}`,
                }}
              />
            </div>
            <span
              className={cn(
                'font-orbitron font-bold text-sm tabular-nums w-6',
                timeLeft <= 8 && 'animate-pulse-glow'
              )}
              style={{ color: timerColor }}
            >
              {timeLeft}
            </span>
          </div>
        </div>

        {/* Question card */}
        <div
          className={cn(
            'rounded-3xl p-8 mb-6 transition-all duration-300',
            phase === 'correct' && 'neon-border-green',
            phase === 'wrong' && 'neon-border-pink',
            phase === 'timeout' && 'opacity-70',
            phase === 'playing' && 'neon-border-cyan',
          )}
          style={{
            background: 'oklch(0.16 0.03 265)',
          }}
        >
          {/* Points badge */}
          <div className="flex justify-between items-start mb-6">
            <span className="text-muted-foreground text-sm font-semibold">Question #{Number(question.id) + 1}</span>
            <div
              className="px-3 py-1 rounded-full text-sm font-bold text-neon-yellow"
              style={{
                background: 'oklch(0.88 0.22 95 / 0.1)',
                border: '1px solid oklch(0.88 0.22 95 / 0.4)',
              }}
            >
              +{Number(question.points)} pts
            </div>
          </div>

          <p className="text-2xl sm:text-3xl font-bold text-foreground leading-relaxed mb-8 text-center">
            {question.questionText}
          </p>

          {/* Answer input */}
          {phase === 'playing' && (
            <div className={cn('space-y-4', inputShake && 'animate-shake')}>
              <input
                ref={inputRef}
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your answer..."
                className="w-full px-5 py-4 rounded-xl text-lg font-semibold text-center bg-secondary border-2 border-border focus:outline-none focus:border-neon-cyan transition-colors placeholder:text-muted-foreground"
                style={{
                  background: 'oklch(0.2 0.03 265)',
                }}
              />
              <AnimatedButton
                variant="cyan"
                size="lg"
                onClick={handleSubmit}
                loading={submitAnswer.isPending}
                disabled={!answer.trim()}
                className="w-full flex items-center justify-center gap-2"
              >
                Submit Answer <ArrowRight className="w-5 h-5" />
              </AnimatedButton>
            </div>
          )}

          {/* Timeout state */}
          {phase === 'timeout' && (
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center gap-2 text-destructive">
                <Clock className="w-6 h-6" />
                <span className="font-bold text-lg">Time's Up!</span>
              </div>
              <p className="text-muted-foreground">
                The correct answer was: <span className="font-bold text-neon-yellow">{question.answer}</span>
              </p>
            </div>
          )}

          {/* Result feedback */}
          {(phase === 'correct' || phase === 'wrong') && lastResult && (
            <div className={cn(
              'rounded-2xl p-5 text-center animate-bounce-in',
              phase === 'correct' ? 'bg-neon-green/10' : 'bg-neon-pink/10'
            )}>
              {phase === 'correct' ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="w-7 h-7 text-neon-green" />
                    <span className="font-orbitron font-bold text-xl text-neon-green glow-green">CORRECT!</span>
                  </div>
                  <p className="text-neon-yellow font-bold text-lg">+{lastResult.pointsEarned} points!</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-2">
                    <XCircle className="w-7 h-7 text-neon-pink" />
                    <span className="font-orbitron font-bold text-xl text-neon-pink glow-pink">WRONG!</span>
                  </div>
                  <p className="text-muted-foreground">
                    The answer was: <span className="font-bold text-neon-yellow">{lastResult.correctAnswer}</span>
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Next button */}
        {(phase === 'correct' || phase === 'wrong' || phase === 'timeout') && !showLevelUp && (
          <div className="flex gap-3 animate-slide-up">
            <AnimatedButton
              variant={phase === 'correct' ? 'green' : 'pink'}
              size="lg"
              onClick={handleNextQuestion}
              className="flex-1 flex items-center justify-center gap-2"
            >
              Next Question <ArrowRight className="w-5 h-5" />
            </AnimatedButton>
            <AnimatedButton
              variant="ghost"
              size="lg"
              onClick={() => onNavigate('home')}
              className="px-4"
            >
              Home
            </AnimatedButton>
          </div>
        )}
      </div>
    </main>
  );
}
