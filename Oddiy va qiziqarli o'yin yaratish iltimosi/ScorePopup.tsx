import { useEffect, useState } from 'react';

interface ScorePopupProps {
  x: number;
  y: number;
  points: number;
  onComplete: () => void;
}

export default function ScorePopup({ x, y, points, onComplete }: ScorePopupProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onComplete();
    }, 1000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) return null;

  return (
    <div
      className="score-popup"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      +{points}
    </div>
  );
}
