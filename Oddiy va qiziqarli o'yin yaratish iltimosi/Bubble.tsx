import { useEffect, useRef } from 'react';

interface BubbleProps {
  id: string;
  x: number;
  y: number;
  size: number;
  onPop: (id: string, x: number, y: number) => void;
  isPopping?: boolean;
}

export default function Bubble({ id, x, y, size, onPop, isPopping }: BubbleProps) {
  const bubbleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPopping && bubbleRef.current) {
      bubbleRef.current.classList.add('bubble-pop');
      const timer = setTimeout(() => {
        onPop(id, x + size / 2, y + size / 2);
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [isPopping, id, x, y, size, onPop]);

  const handleClick = () => {
    onPop(id, x + size / 2, y + size / 2);
  };

  return (
    <div
      ref={bubbleRef}
      className="bubble"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        width: `${size}px`,
        height: `${size}px`,
        animation: 'neonGlow 2s ease-in-out infinite',
      }}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
    />
  );
}
