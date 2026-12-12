import React from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'light' | 'dark';
  onClick?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  variant = 'light',
  onClick,
}) => {
  const isDark = variant === 'dark';

  return (
    <div
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl transition-all duration-200 ease-out hover:-translate-y-1 ${
        isDark
          ? 'navy-card hover:border-[#D4AA5F]/50 hover:shadow-[0_24px_56px_-18px_rgba(0,0,0,0.55)]'
          : 'editorial-card hover:border-[#C99A49]/55 hover:shadow-[0_20px_44px_-16px_rgba(11,19,43,0.14)]'
      } ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
