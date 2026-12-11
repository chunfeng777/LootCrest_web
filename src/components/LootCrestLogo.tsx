import React from 'react';
import { motion } from 'framer-motion';

interface LootCrestLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  showTagline?: boolean;
  animated?: boolean;
}

export const LootCrestLogo: React.FC<LootCrestLogoProps> = ({
  size = 'md',
  showWordmark = true,
  showTagline = false,
  animated = true,
}) => {
  const dimensions = {
    sm: 'h-9 w-9',
    md: 'h-11 w-11',
    lg: 'h-16 w-16',
  }[size];

  const textSize = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  }[size];

  return (
    <div className="inline-flex items-center gap-3 select-none group">
      <motion.div
        whileHover={animated ? { scale: 1.06, rotate: 1.5 } : undefined}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        className={`relative ${dimensions} shrink-0`}
      >
        {/* Subtle outer aura glow */}
        <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#E6C27A]/30 via-[#6366F1]/20 to-transparent blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative h-full w-full drop-shadow-[0_0_12px_rgba(230,194,122,0.35)]"
          aria-label="LootCrest Geometric Crest Emblem"
        >
          <defs>
            <linearGradient id="lcGoldGrad" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF6DB" />
              <stop offset="35%" stopColor="#E6C27A" />
              <stop offset="70%" stopColor="#C69742" />
              <stop offset="100%" stopColor="#F4D898" />
            </linearGradient>
            <linearGradient id="lcDarkGrad" x1="12" y1="8" x2="52" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#171C2D" />
              <stop offset="100%" stopColor="#080A11" />
            </linearGradient>
            <linearGradient id="lcFacetGrad" x1="32" y1="6" x2="32" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
              <stop offset="48%" stopColor="#E6C27A" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0.24" />
            </linearGradient>
          </defs>

          {/* Outer Geometric Shield */}
          <path
            d="M32 3L55 13.5V31.5C55 46.2 44.8 56.4 32 61C19.2 56.4 9 46.2 9 31.5V13.5L32 3Z"
            fill="url(#lcDarkGrad)"
            stroke="url(#lcGoldGrad)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Inner Faceted Bevel */}
          <path
            d="M32 7.5L50.5 16V31.2C50.5 43.2 42.1 51.8 32 55.8C21.9 51.8 13.5 43.2 13.5 31.2V16L32 7.5Z"
            fill="url(#lcFacetGrad)"
            stroke="url(#lcGoldGrad)"
            strokeOpacity="0.38"
            strokeWidth="1"
          />

          {/* Apex Crown Diamond */}
          <path d="M32 10.5L36.5 16L32 20.5L27.5 16L32 10.5Z" fill="url(#lcGoldGrad)" />

          {/* Interlocking Architectural L + C */}
          <path
            d="M21 21.5L25.5 23.5V40.5L33.5 44.5L32 49L21 43.2V21.5Z"
            fill="url(#lcGoldGrad)"
          />
          <path
            d="M43 24.5L35 20.5L33.5 24.8L38.5 27.3V37.2L33.5 39.7L35.2 43.8L43 39.8V24.5Z"
            fill="url(#lcGoldGrad)"
            fillOpacity="0.92"
          />
          <path
            d="M32 24V38"
            stroke="#FFF5D6"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display font-bold tracking-[0.18em] text-white ${textSize} group-hover:text-[#FFF5D6] transition-colors`}
          >
            LOOT<span className="text-gold-gradient">CREST</span>
          </span>
          {showTagline && (
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.28em] text-[#E6C27A]/80">
              Consulting · Marketing · Events
            </span>
          )}
        </div>
      )}
    </div>
  );
};
