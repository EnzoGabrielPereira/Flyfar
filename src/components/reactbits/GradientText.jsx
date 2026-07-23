import React from 'react';

/**
 * Animated gradient text with moving background.
 * Inspired by react-bits GradientText component.
 */
export function GradientText({ children, className = '', colors = ['#6366f1', '#8b5cf6', '#a78bfa', '#6366f1'], speed = 3 }) {
  const gradientStyle = {
    backgroundImage: `linear-gradient(90deg, ${colors.join(', ')})`,
    backgroundSize: '300% 100%',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    animation: `gradientShift ${speed}s ease-in-out infinite`,
  };

  return (
    <>
      <style>{`
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>
      <span className={className} style={gradientStyle}>
        {children}
      </span>
    </>
  );
}

export default GradientText;
