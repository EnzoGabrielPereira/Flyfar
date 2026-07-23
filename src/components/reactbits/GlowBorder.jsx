import React from 'react';

/**
 * Button/Card wrapper with an animated glowing border.
 * Inspired by react-bits StarBorder / BorderGlow.
 */
export function GlowBorder({ children, className = '', color = '#6366f1', size = 2 }) {
  return (
    <>
      <style>{`
        @keyframes glowRotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
      <div className={`relative rounded-xl overflow-hidden ${className}`} style={{ padding: `${size}px` }}>
        {/* Animated rotating conic gradient border */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: `conic-gradient(from 0deg, transparent, ${color}, transparent, ${color}, transparent)`,
            animation: 'glowRotate 4s linear infinite',
          }}
        />

        {/* Inner content */}
        <div className="relative z-10 bg-white rounded-[10px] h-full">
          {children}
        </div>
      </div>
    </>
  );
}

export default GlowBorder;
