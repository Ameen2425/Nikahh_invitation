import React from 'react';

/**
 * Subtle ambient expanding gold and soft-rose rings.
 * Uses GPU-friendly CSS animations and respects prefers-reduced-motion.
 */
export default function RippleEffect({ size = 220, duration = '5.8s', className = '' }) {
  return (
    <div
      className={`ripple-container ${className}`}
      aria-hidden="true"
      style={{
        '--ripple-size': `${size}px`,
        '--ripple-duration': duration,
      }}
    >
      <span className="ripple-ring" />
      <span className="ripple-ring ripple-ring-rose" />
      <span className="ripple-ring ripple-ring-gold" />
    </div>
  );
}
