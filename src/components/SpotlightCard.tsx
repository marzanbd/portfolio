import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  showBrackets?: boolean;
}

/**
 * Vantage structural container: flat blue-black paper surface with optional corner ticks.
 * Preserves the original component props and event hooks without radial glow washes.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  onClick,
  showBrackets = true,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [, setPosition] = useState({ x: 0, y: 0 });
  const [, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative rounded-card bg-paper-2 text-ink ${showBrackets ? 'ticks' : 'border border-rule'} ${className}`}
    >
      <div className="relative z-base h-full">{children}</div>
    </div>
  );
};
