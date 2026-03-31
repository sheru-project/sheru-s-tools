import React from 'react';

interface AdSpaceProps {
  type: 'banner' | 'sidebar' | 'in-content' | 'footer';
  className?: string;
}

export default function AdSpace({ type, className = '' }: AdSpaceProps) {
  const getDimensions = () => {
    switch (type) {
      case 'banner': return '728 x 90';
      case 'sidebar': return '300 x 600';
      case 'in-content': return 'Auto Responsive';
      case 'footer': return '970 x 90';
      default: return 'Ad Space';
    }
  };

  const getHeight = () => {
    switch (type) {
      case 'banner': return 'h-24';
      case 'sidebar': return 'h-[600px]';
      case 'footer': return 'h-20';
      default: return 'h-32';
    }
  };

  return (
    <div className={`ad-container my-12 ${className}`}>
      <div className="flex flex-col items-center justify-center">
        {/* Completely empty space for the ad, no labels, just a clean container */}
        <div 
          className={`w-full ${getHeight()} bg-transparent border border-zinc-900/20 rounded-[2rem] flex items-center justify-center relative overflow-hidden transition-all duration-700 hover:border-red-600/5`}
          aria-hidden="true"
        >
          {/* Extremely subtle background pattern, almost invisible */}
          <div className="absolute inset-0 opacity-[0.01] bg-[radial-gradient(#dc2626_1px,transparent_1px)] [background-size:32px_32px]" />
          
          {/* Tiny dot to indicate something is there for the developer/owner, but invisible to users */}
          <div className="w-1 h-1 bg-zinc-900 rounded-full opacity-10" />
        </div>
      </div>
    </div>
  );
}
