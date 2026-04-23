import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCcw } from 'lucide-react';
import { Direction, Position } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Position[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const GAME_SPEED = 120;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Position>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Position[]) => {
    let newFood: Position;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood({ x: 5, y: 5 });
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, score, highScore, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, GAME_SPEED);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake]);

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Scoreboard */}
      <div className="w-full flex justify-between px-2 font-mono">
        <div className="flex flex-col">
          <span className="text-[12px] opacity-50 uppercase">DATA_BYTES</span>
          <span className="text-3xl font-bold animate-glitch tracking-widest">{score.toString().padStart(6, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[12px] opacity-50 uppercase flex items-center gap-1"><Trophy size={10} /> MAX_LEVEL</span>
          <span className="text-3xl font-bold text-[#ff00ff] italic tracking-widest">{highScore.toString().padStart(6, '0')}</span>
        </div>
      </div>

      {/* Grid Container */}
      <div 
        className="relative bg-black pixel-border p-1 screen-tear"
      >
        <div 
          className="grid relative"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            width: '320px',
            aspectRatio: '1/1'
          }}
        >
          {/* Render Snake */}
          {snake.map((segment, index) => (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={`
                ${index === 0 ? 'bg-[#ff00ff]' : 'bg-[#00ffff] opacity-80'}
                w-full h-full p-[1px]
              `}
              style={{
                gridColumnStart: segment.x + 1,
                gridRowStart: segment.y + 1,
              }}
            >
              <div className="w-full h-full border border-black/50" />
            </div>
          ))}

          {/* Render Food */}
          <motion.div
            animate={{
              opacity: [1, 0, 1],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 0.1, repeat: Infinity }}
            className="bg-[#ff00ff] w-full h-full"
            style={{
              gridColumnStart: food.x + 1,
              gridRowStart: food.y + 1,
            }}
          >
            <div className="w-full h-full border-2 border-white/50" />
          </motion.div>
        </div>

        {/* Overlays */}
        <AnimatePresence>
          {isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-30 bg-black flex flex-col items-center justify-center p-4 text-center"
            >
              <h2 className="text-4xl font-bold text-[#ff00ff] animate-glitch mb-2 uppercase break-all">KERNEL_PANIC</h2>
              <p className="font-mono text-sm mb-6 text-[#00ffff] opacity-70">CORE_DUMP: {score}</p>
              <button
                onClick={resetGame}
                className="bg-[#00ffff] text-black px-6 py-2 font-bold uppercase hover:bg-white active:translate-y-1 transition-all pixel-border"
              >
                REINITIALIZE
              </button>
            </motion.div>
          )}

          {isPaused && !isGameOver && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-20 bg-black/50 backdrop-grayscale flex items-center justify-center"
            >
              <div className="bg-black pixel-border-magenta px-10 py-4">
                <span className="text-[#ff00ff] font-bold animate-pulse uppercase tracking-[1em]">IDLE</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Machine Readout */}
      <div className="text-[10px] font-mono opacity-40 uppercase tracking-tighter w-full max-w-[320px]">
        [SYS_CMD]: USE ARROWS TO NAVIGATE THREADS // SPACE TO HALT PROCESSES // FRAGMENTATION: 14%
      </div>
    </div>
  );
}
