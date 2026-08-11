import React from 'react';
import logoImg from '../../assets/logo (1).jpg';

export function Logo({ size = 'md', showText = true, variant = 'light', className = '' }) {
  const imageHeights = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-14',
    xl: 'h-20',
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-xl',
    xl: 'text-2xl',
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative overflow-hidden rounded-lg bg-white p-1 shadow-sm border border-neutral-200/80 inline-flex items-center justify-center shrink-0">
        <img
          src={logoImg}
          alt="GMIT 15 Years of Tomorrow - JIS Group Educational Initiatives"
          className={`${imageHeights[size] || 'h-10'} w-auto object-contain rounded`}
        />
      </div>
      {showText && (
        <div className="leading-tight">
          <div className="flex items-center">
            <span className={`font-bold ${variant === 'dark' ? 'text-white' : 'text-neutral-900'} ${textSizes[size]}`}>
              GMIT
            </span>
            <span className={`font-bold text-primary-600 ${textSizes[size]} ml-1`}>
              Residentia
            </span>
          </div>
          <span className={`block text-[10px] tracking-wider uppercase font-semibold ${variant === 'dark' ? 'text-neutral-400' : 'text-neutral-500'}`}>
            JIS Group Institution
          </span>
        </div>
      )}
    </div>
  );
}

export default Logo;
