import React, { memo } from 'react';

/**
 * Optimized, lightweight Animated Sky Background
 */
export const AnimatedSkyBackground = memo(function AnimatedSkyBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-gradient-to-b from-sky-300/20 via-sky-100/30 to-slate-50">
      {/* Real Cloudscape Wallpaper Image Background - Optimized */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: `url('/images/cloudscape.png')` }}
      ></div>

      {/* Subtle Sky Light Glow */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-sky-200/40 rounded-full blur-2xl"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[300px] bg-sky-100/50 rounded-full blur-2xl"></div>
    </div>
  );
});

export default AnimatedSkyBackground;
