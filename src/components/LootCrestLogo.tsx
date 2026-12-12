import React from 'react';
import { motion } from 'framer-motion';

interface LootCrestLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  showWordmark?: boolean;
  showTagline?: boolean;
  animated?: boolean;
}

export const LootCrestLogo: React.FC<LootCrestLogoProps> = ({
  size = 'md',
  variant = 'light',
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

  const isDarkBg = variant === 'dark';

  return (
    <div className="inline-flex items-center gap-3 select-none group">
      <motion.div
        whileHover={animated ? { scale: 1.05, rotate: 1.2 } : undefined}
        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
        className={`relative ${dimensions} shrink-0`}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative h-full w-full drop-shadow-[0_6px_14px_rgba(11,19,43,0.18)]"
          aria-label="LootCrest Geometric Crest Emblem"
        >
          <defs>
            <linearGradient id="lcBronze" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5DC9F" />
              <stop offset="45%" stopColor="#C99A49" />
              <stop offset="100%" stopColor="#9A6C22" />
            </linearGradient>
            <linearGradient id="lcNavy" x1="10" y1="6" x2="54" y2="58" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1A2B56" />
              <stop offset="100%" stopColor="#0B132B" />
            </linearGradient>
          </defs>

          <path
            d="M32 3L55 13.5V31.5C55 46.2 44.8 56.4 32 61C19.2 56.4 9 46.2 9 31.5V13.5L32 3Z"
            fill="url(#lcNavy)"
            stroke="url(#lcBronze)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M32 7.5L50.5 16V31.2C50.5 43.2 42.1 51.8 32 55.8C21.9 51.8 13.5 43.2 13.5 31.2V16L32 7.5Z"
            stroke="url(#lcBronze)"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <path d="M32 10.5L36.5 16L32 20.5L27.5 16L32 10.5Z" fill="url(#lcBronze)" />
          <path
            d="M21 21.5L25.5 23.5V40.5L33.5 44.5L32 49L21 43.2V21.5Z"
            fill="url(#lcBronze)"
          />
          <path
            d="M43 24.5L35 20.5L33.5 24.8L38.5 27.3V37.2L33.5 39.7L35.2 43.8L43 39.8V24.5Z"
            fill="url(#lcBronze)"
            fillOpacity="0.92"
          />
          <path
            d="M32 24V38"
            stroke="#F5DC9F"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display font-bold tracking-[0.16em] ${textSize} ${
              isDarkBg ? 'text-white' : 'text-[#0B132B]'
            }`}
          >
            LOOT<span className={isDarkBg ? 'text-[#E6C27A]' : 'text-[#A87928]'}>CREST</span>
          </span>
          {showTagline && (
            <span
              className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.24em] ${
                isDarkBg ? 'text-[#E6C27A]/80' : 'text-slate-500'
              }`}
            >
              Advisory · Marketing · Events
            </span>
          )}
        </div>
      )}
    </div>
  );
};
