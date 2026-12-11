import React, { useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, opacity: 0 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y - rect.height / 2) / rect.height) * -5;
    const ry = ((x - rect.width / 2) / rect.width) * 5;
    setCoords({ x, y, opacity: 1 });
    setTilt({ rx, ry });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, opacity: 0 }));
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B0D16]/85 backdrop-blur-xl ${className}`}
    >
      {/* Dynamic champagne-gold cursor spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: coords.opacity,
          background: `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, rgba(230, 194, 122, 0.16), transparent 60%)`,
        }}
      />
      {/* Subtle border highlight on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl border border-[#E6C27A]/0 transition-colors duration-300 group-hover:border-[#E6C27A]/35"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
