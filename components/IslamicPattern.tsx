import React from 'react';

export const IslamicPattern: React.FC<{ className?: string, opacity?: number }> = ({ className = "", opacity = 0.03 }) => {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`} style={{ zIndex: 0 }}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="islamic-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
             <path d="M50 0 L100 50 L50 100 L0 50 Z" fill="none" stroke="#7A3E26" strokeWidth="1" opacity={opacity * 20} />
             <circle cx="50" cy="50" r="20" fill="none" stroke="#7A3E26" strokeWidth="0.5" opacity={opacity * 20} />
             <path d="M50 0 L50 100 M0 50 L100 50" stroke="#F8C343" strokeWidth="0.5" opacity={opacity * 20} />
          </pattern>
        </defs>
        <rect x="0" y="0" width="100%" height="100%" fill="url(#islamic-pattern)" />
      </svg>
    </div>
  );
};