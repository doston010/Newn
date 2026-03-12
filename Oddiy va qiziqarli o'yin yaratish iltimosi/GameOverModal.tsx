import { Button } from '@/components/ui/button';

interface GameOverModalProps {
  score: number;
  highScore: number;
  onRestart: () => void;
}

export default function GameOverModal({ score, highScore, onRestart }: GameOverModalProps) {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="game-over-modal rounded-lg p-8 text-center max-w-md">
        <h1 className="text-4xl font-bold mb-6 text-[#00f0ff]" style={{ textShadow: '0 0 20px rgba(0, 240, 255, 0.8)' }}>
          GAME OVER
        </h1>
        
        <div className="mb-8 space-y-4">
          <div>
            <p className="text-[#a0a0c0] text-lg mb-2">Final Score</p>
            <p className="text-5xl font-bold text-[#ff00ff]" style={{ textShadow: '0 0 20px rgba(255, 0, 255, 0.8)' }}>
              {score}
            </p>
          </div>
          
          <div>
            <p className="text-[#a0a0c0] text-lg mb-2">High Score</p>
            <p className="text-3xl font-bold text-[#00ff41]" style={{ textShadow: '0 0 15px rgba(0, 255, 65, 0.8)' }}>
              {highScore}
            </p>
          </div>
        </div>

        <Button
          onClick={onRestart}
          className="w-full bg-[#ff00ff] hover:bg-[#ff00ff]/80 text-[#0a0e27] font-bold py-3 text-lg rounded-lg transition-all"
          style={{
            boxShadow: '0 0 20px rgba(255, 0, 255, 0.6)',
          }}
        >
          PLAY AGAIN
        </Button>
      </div>
    </div>
  );
}
