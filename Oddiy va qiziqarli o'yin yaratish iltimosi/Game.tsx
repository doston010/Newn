import { useEffect, useRef, useState } from 'react';
import Bubble from './Bubble';
import ScorePopup from './ScorePopup';
import GameOverModal from './GameOverModal';

interface BubbleData {
  id: string;
  x: number;
  y: number;
  size: number;
  isPopping?: boolean;
}

interface ScorePopupData {
  id: string;
  x: number;
  y: number;
  points: number;
}

const BUBBLE_SIZES = [40, 50, 60, 70];
const GAME_DURATION = 60; // 60 seconds
const BUBBLE_SPAWN_RATE = 800; // ms

export default function Game() {
  const [bubbles, setBubbles] = useState<BubbleData[]>([]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('neon-bubble-pop-highscore');
    return saved ? parseInt(saved) : 0;
  });
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [gameOver, setGameOver] = useState(false);
  const [scorePopups, setScorePopups] = useState<ScorePopupData[]>([]);
  const gameContainerRef = useRef<HTMLDivElement>(null);
  const spawnTimerRef = useRef<NodeJS.Timeout | null>(null);
  const gameTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Game timer
  useEffect(() => {
    if (gameOver) return;

    gameTimerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameOver(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (gameTimerRef.current) clearInterval(gameTimerRef.current);
    };
  }, [gameOver]);

  // Bubble spawner
  useEffect(() => {
    if (gameOver) return;

    const spawnBubble = () => {
      if (!gameContainerRef.current) return;

      const container = gameContainerRef.current;
      const size = BUBBLE_SIZES[Math.floor(Math.random() * BUBBLE_SIZES.length)];
      const maxX = Math.max(0, container.clientWidth - size);
      const maxY = Math.max(0, container.clientHeight - size);

      const x = Math.random() * maxX;
      const y = Math.random() * maxY;

      const newBubble: BubbleData = {
        id: `bubble-${Date.now()}-${Math.random()}`,
        x,
        y,
        size,
      };

      setBubbles((prev) => [...prev, newBubble]);
    };

    spawnTimerRef.current = setInterval(spawnBubble, BUBBLE_SPAWN_RATE);
    spawnBubble(); // Spawn first bubble immediately

    return () => {
      if (spawnTimerRef.current) clearInterval(spawnTimerRef.current);
    };
  }, [gameOver]);

  // Update high score
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('neon-bubble-pop-highscore', score.toString());
    }
  }, [score, highScore]);

  const handleBubblePop = (id: string, x: number, y: number) => {
    setBubbles((prev) =>
      prev.map((bubble) =>
        bubble.id === id ? { ...bubble, isPopping: true } : bubble
      )
    );

    // Add score popup
    const popupId = `popup-${Date.now()}-${Math.random()}`;
    const points = 10;
    setScorePopups((prev) => [...prev, { id: popupId, x, y, points }]);
    setScore((prev) => prev + points);
  };

  const handlePopupComplete = (id: string) => {
    setScorePopups((prev) => prev.filter((popup) => popup.id !== id));
    setBubbles((prev) => prev.filter((bubble) => bubble.id !== id));
  };

  const handleRestart = () => {
    setBubbles([]);
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setGameOver(false);
    setScorePopups([]);
  };

  return (
    <div
      ref={gameContainerRef}
      className="game-container grid-background relative w-full h-screen bg-[#0a0e27] overflow-hidden"
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-[#0a0e27] via-[#0a0e27]/70 to-transparent p-6 border-b border-[#2a2a4e]/50">
        <div className="flex justify-between items-center max-w-6xl mx-auto">
          <div>
            <h1 className="text-3xl font-bold text-[#00f0ff]" style={{ textShadow: '0 0 20px rgba(0, 240, 255, 0.8)' }}>
              NEON BUBBLE POP
            </h1>
          </div>
          <div className="flex gap-8">
            <div className="text-center">
              <p className="text-[#a0a0c0] text-sm mb-1">SCORE</p>
              <p className="score-display">{score}</p>
            </div>
            <div className="text-center">
              <p className="text-[#a0a0c0] text-sm mb-1">TIME</p>
              <p className="score-display text-[#00ff41]">{timeLeft}s</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bubbles */}
      {bubbles.map((bubble) => (
        <Bubble
          key={bubble.id}
          id={bubble.id}
          x={bubble.x}
          y={bubble.y}
          size={bubble.size}
          onPop={handleBubblePop}
          isPopping={bubble.isPopping}
        />
      ))}

      {/* Score Popups */}
      {scorePopups.map((popup) => (
        <ScorePopup
          key={popup.id}
          x={popup.x}
          y={popup.y}
          points={popup.points}
          onComplete={() => handlePopupComplete(popup.id)}
        />
      ))}

      {/* Game Over Modal */}
      {gameOver && (
        <GameOverModal
          score={score}
          highScore={highScore}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
