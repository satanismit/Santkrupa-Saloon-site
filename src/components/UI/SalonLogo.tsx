import React from 'react';
import { SALON_CONFIG } from '../../data/salonData';

interface SalonLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export const SalonLogo: React.FC<SalonLogoProps> = ({
  size = 'md',
  showTagline = false,
  className = '',
}) => {
  const iconSize = size === 'sm' ? 32 : size === 'lg' ? 46 : 38;

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className="relative flex items-center justify-center rounded-xl border border-[#C6A66B]/45 bg-[#292522] shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
        style={{ width: iconSize, height: iconSize }}
      >
        <svg
          viewBox="0 0 48 48"
          className="h-[68%] w-[68%]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M15 9L24 4L33 9"
            stroke="#C6A66B"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="13"
            y1="14"
            x2="31"
            y2="32"
            stroke="#F4EBDD"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <line
            x1="35"
            y1="14"
            x2="17"
            y2="32"
            stroke="#C6A66B"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="15" cy="35" r="4.2" stroke="#C6A66B" strokeWidth="2.4" />
          <circle cx="33" cy="35" r="4.2" stroke="#F4EBDD" strokeWidth="2.4" />
          <circle cx="24" cy="23" r="1.8" fill="#C6A66B" />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-bold tracking-[0.16em] text-[#F4EBDD] ${
            size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base'
          }`}
        >
          {SALON_CONFIG.brandName}
        </span>
        {showTagline && (
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6A66B]">
            Luxury Grooming Lounge
          </span>
        )}
      </div>
    </div>
  );
};
