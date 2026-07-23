import React from 'react';

/**
 * Text with an animated shiny light sweep effect.
 * Inspired by react-bits ShinyText component.
 */
export function ShinyText({ children, className = '', speed = 3, color = 'rgba(99, 102, 241, 0.3)' }) {
  return (
    <>
      <style>{`
        @keyframes shinySweep {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
      <span
        className={`relative inline-block ${className}`}
        style={{
          backgroundImage: `linear-gradient(90deg, transparent 33%, ${color} 50%, transparent 67%)`,
          backgroundSize: '200% 100%',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          animation: `shinySweep ${speed}s linear infinite`,
        }}
      >
        {children}
      </span>
    </>
  );
}

export default ShinyText;
