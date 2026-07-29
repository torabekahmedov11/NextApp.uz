import React from 'react';

export const LogoIcon = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <defs>
      <linearGradient id="logoGradPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FF5E1E" />
        <stop offset="45%" stopColor="#FF9F43" />
        <stop offset="75%" stopColor="#00F2FE" />
        <stop offset="100%" stopColor="#6157FF" />
      </linearGradient>
      <linearGradient id="logoGradGlow" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FF5E1E" stopOpacity="0.8" />
        <stop offset="100%" stopColor="#00F2FE" stopOpacity="0.8" />
      </linearGradient>
      <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="6" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    
    {/* Outer Glow Shadow */}
    <path 
      d="M32 24 L96 54 C104 58 104 64 96 68 L32 98 C22 103 14 96 14 86 L14 36 C14 26 22 19 32 24 Z" 
      fill="none" 
      stroke="url(#logoGradGlow)" 
      strokeWidth="12" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      opacity="0.5" 
      filter="url(#glowEffect)"
    />
    
    {/* Main Ribbon Action Button Triangle */}
    <path 
      d="M32 24 L96 54 C104 58 104 64 96 68 L32 98 C22 103 14 96 14 86 L14 36 C14 26 22 19 32 24 Z" 
      fill="none" 
      stroke="url(#logoGradPrimary)" 
      strokeWidth="14" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
    />
    
    {/* Inner Accent Play Dot */}
    <circle cx="48" cy="61" r="7" fill="url(#logoGradPrimary)" />
  </svg>
);

export const Logo = ({ showTagline = true, size = "md" }) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-14 h-14"
  };

  const textClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl"
  };

  return (
    <div className="flex items-center gap-3 group cursor-pointer">
      <div className="relative">
        <LogoIcon className={`${sizeClasses[size]} transition-transform duration-300 group-hover:scale-105`} />
      </div>
      <div className="flex flex-col justify-center">
        <div className={`font-black tracking-wider ${textClasses[size]} text-white flex items-center`}>
          <span>NEXTAPP</span>
          <span className="text-[#00F2FE]">.UZ</span>
        </div>
        {showTagline && (
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 group-hover:text-[#FF5E1E] transition-colors">
            Harakatni Boshlang
          </span>
        )}
      </div>
    </div>
  );
};
