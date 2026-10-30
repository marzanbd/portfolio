import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  showBrackets?: boolean;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  onClick,
  showBrackets = true,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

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
      className={`group relative overflow-hidden rounded-lg bg-[#09090D]/90 backdrop-blur-xl border border-white/[0.08] transition-all duration-500 hover:border-white/[0.24] hover:bg-[#0B0B10]/95 ${className}`}
    >
      {/* Radial Cursor Spotlight Inside Card */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-500"
        style={{
          opacity,
          background: `radial-gradient(480px circle at ${position.x}px ${position.y}px, rgba(255, 255, 255, 0.065), transparent 45%)`,
        }}
      />

      {/* Top Hairline Laser Specular Highlight */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Aerospace / Vercel Precision 1px Corner Target Brackets */}
      {showBrackets && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-white/25 group-hover:border-white/80 transition-colors duration-300"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-white/25 group-hover:border-white/80 transition-colors duration-300"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-white/25 group-hover:border-white/80 transition-colors duration-300"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-white/25 group-hover:border-white/80 transition-colors duration-300"
          />
        </>
      )}

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
