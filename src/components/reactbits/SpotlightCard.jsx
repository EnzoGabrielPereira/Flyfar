import React, { useRef, useState } from 'react';

/**
 * Card with a dynamic spotlight that follows the mouse cursor.
 * Inspired by react-bits SpotlightCard component.
 */
export function SpotlightCard({ children, className = '', spotlightColor = 'rgba(99, 102, 241, 0.15)' }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden rounded-xl border border-slate-200/60 bg-white shadow-card transition-shadow duration-300 hover:shadow-elevated ${className}`}
      style={{ isolation: 'isolate' }}
    >
      {/* Spotlight radial glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`,
        }}
      />

      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

export default SpotlightCard;
