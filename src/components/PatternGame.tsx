'use client';

import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Rocket } from 'lucide-react';

const GRID_SIZE = 3;
const INITIAL_SEQUENCE_LENGTH = 2;
const LEVEL_UP_INCREMENT = 1;

type GameState = 'start' | 'memorize' | 'input' | 'won' | 'lost';

export default function PatternGame() {
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerSequence, setPlayerSequence] = useState<number[]>([]);
  const [gameState, setGameState] = useState<GameState>('start');
  const [level, setLevel] = useState(1);
  const [lit, setLit] = useState<number | null>(null);
  const { toast } = useToast();

  const generateSequence = useCallback((length: number) => {
    const newSequence = [];
    for (let i = 0; i < length; i++) {
      newSequence.push(Math.floor(Math.random() * (GRID_SIZE * GRID_SIZE)));
    }
    setSequence(newSequence);
  }, []);

  const startGame = useCallback(() => {
    setPlayerSequence([]);
    generateSequence(INITIAL_SEQUENCE_LENGTH + (level - 1) * LEVEL_UP_INCREMENT);
    setGameState('memorize');
  }, [level, generateSequence]);
  
  const resetGame = useCallback(() => {
    setLevel(1);
    setGameState('start');
    setPlayerSequence([]);
    setSequence([]);
  }, []);

  useEffect(() => {
    if (gameState === 'memorize' && sequence.length > 0) {
      let i = 0;
      const interval = setInterval(() => {
        setLit(sequence[i]);
        setTimeout(() => setLit(null), 500);
        i++;
        if (i >= sequence.length) {
          clearInterval(interval);
          setGameState('input');
        }
      }, 800);
      return () => clearInterval(interval);
    }
  }, [gameState, sequence]);

  const handlePlayerInput = (index: number) => {
    if (gameState !== 'input') return;

    const newPlayerSequence = [...playerSequence, index];
    setPlayerSequence(newPlayerSequence);

    if (newPlayerSequence[newPlayerSequence.length - 1] !== sequence[newPlayerSequence.length - 1]) {
      setGameState('lost');
      toast({ title: 'Oops!', description: 'Wrong pattern. Try again!', variant: 'destructive' });
      resetGame();
      return;
    }

    if (newPlayerSequence.length === sequence.length) {
      setGameState('won');
      toast({
        title: 'Success!',
        description: `You completed level ${level}! Pet stats improved.`,
        action: <Rocket className="h-5 w-5 text-white" />,
      });
      setLevel(prev => prev + 1);
    }
  };

  const getMessage = () => {
    switch(gameState) {
      case 'start': return `Press "Start Level ${level}" to begin.`;
      case 'memorize': return 'Memorize the pattern...';
      case 'input': return 'Your turn! Repeat the pattern.';
      case 'won': return `Level ${level - 1 > 0 ? level -1 : 1} complete! Ready for the next?`;
      case 'lost': return 'Game over! You can start again.';
      default: return '';
    }
  }

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      <p className="font-semibold text-lg text-center min-h-[28px]">{getMessage()}</p>
      <div className={cn("grid gap-2", `grid-cols-${GRID_SIZE}`)} style={{gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`}}>
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, index) => (
          <Button
            key={index}
            variant="outline"
            className={cn(
              'h-20 w-20 md:h-24 md:w-24 transition-colors duration-200',
              lit === index ? 'bg-accent' : 'bg-card',
              gameState !== 'input' && 'cursor-not-allowed'
            )}
            onClick={() => handlePlayerInput(index)}
            disabled={gameState !== 'input'}
          />
        ))}
      </div>
      <Button 
        onClick={gameState === 'won' || gameState === 'start' ? startGame : resetGame} 
        size="lg"
        className="w-48"
      >
        {gameState === 'won' ? `Start Level ${level}` : gameState === 'start' ? `Start Level ${level}` : 'Restart'}
      </Button>
    </div>
  );
}
