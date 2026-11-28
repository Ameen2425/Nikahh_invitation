import React, { useMemo } from 'react';

const PETAL_SHADES = [
  'linear-gradient(145deg, #E8B4BC 0%, #C47A86 100%)', // Soft blush rose
  'linear-gradient(145deg, #D99AA4 0%, #A95F6C 100%)', // Muted rose
  'linear-gradient(145deg, #F7F0DF 0%, #DCC99C 100%)', // Warm ivory
  'linear-gradient(145deg, #E5C882 0%, #C6A45A 100%)', // Subtle antique gold
];

/**
 * Continuous falling rose petals atmosphere using lightweight CSS keyframe animations.
 * Optimized petal count for smooth performance on mid-range mobile devices.
 */
export default function RosePetalAtmosphere({ active = true }) {
  const petals = useMemo(() => {
    const count = 14;
    return Array.from({ length: count }, (_, idx) => {
      const left = ((idx * 7.3 + (idx % 3) * 4) % 94) + 3;
      const size = 10 + ((idx * 3) % 8);
      const duration = 11.5 + ((idx * 1.7) % 6.5);
      const swayDuration = 3.8 + ((idx * 0.9) % 2.6);
      const delay = -((idx * 1.65) % 14);
      const drift = (idx % 2 === 0 ? 1 : -1) * (24 + ((idx * 11) % 36));
      const opacity = 0.48 + ((idx * 0.07) % 0.28);
      const color = PETAL_SHADES[idx % PETAL_SHADES.length];

      return {
        id: idx,
        left: `${left}%`,
        size: `${size}px`,
        duration: `${duration.toFixed(1)}s`,
        swayDuration: `${swayDuration.toFixed(1)}s`,
        delay: `${delay.toFixed(2)}s`,
        drift: `${drift}px`,
        opacity: opacity.toFixed(2),
        color,
      };
    });
  }, []);

  if (!active) return null;

  return (
    <div className="petal-atmosphere" aria-hidden="true">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="rose-petal-track"
          style={{
            '--petal-left': petal.left,
            '--petal-size': petal.size,
            '--petal-duration': petal.duration,
            '--sway-duration': petal.swayDuration,
            '--petal-delay': petal.delay,
            '--petal-drift': petal.drift,
            '--petal-opacity': petal.opacity,
            '--petal-color': petal.color,
          }}
        >
          <div className="rose-petal-shape" />
        </div>
      ))}
    </div>
  );
}
