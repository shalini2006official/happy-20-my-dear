import React from 'react';

const HEARTS = [
  { left: '6%', size: 15, duration: 15, delay: 0, color: '#ffb3ce' },
  { left: '16%', size: 12, duration: 18, delay: 3, color: '#f28ab2' },
  { left: '28%', size: 17, duration: 16, delay: 6, color: '#e5b8ad' },
  { left: '42%', size: 13, duration: 19, delay: 1.5, color: '#ffd6e8' },
  { left: '58%', size: 16, duration: 14, delay: 4.5, color: '#ffb3ce' },
  { left: '72%', size: 14, duration: 17, delay: 2, color: '#c98a7e' },
  { left: '84%', size: 18, duration: 15, delay: 7, color: '#f28ab2' },
  { left: '93%', size: 12, duration: 20, delay: 5, color: '#ffd6e8' },
];

const PETALS = [
  { left: '10%', duration: 16, delay: 1 },
  { left: '24%', duration: 19, delay: 5 },
  { left: '38%', duration: 15, delay: 2.5 },
  { left: '52%', duration: 18, delay: 7 },
  { left: '67%', duration: 14, delay: 0.5 },
  { left: '80%', duration: 17, delay: 4 },
  { left: '91%', duration: 20, delay: 6 },
];

const SPARKLES = [
  { left: '12%', top: '18%', duration: 3.2, delay: 0 },
  { left: '25%', top: '65%', duration: 4.1, delay: 1.2 },
  { left: '48%', top: '24%', duration: 3.6, delay: 0.7 },
  { left: '64%', top: '76%', duration: 4.4, delay: 1.9 },
  { left: '78%', top: '32%', duration: 3.3, delay: 0.4 },
  { left: '88%', top: '60%', duration: 3.9, delay: 1.5 },
];

export default function AmbientLayer() {
  return (
    <div className="ambient-layer" aria-hidden="true">
      {HEARTS.map((heart, idx) => (
        <span
          key={`heart-${idx}`}
          className="ambient-heart"
          style={{
            left: heart.left,
            fontSize: `${heart.size}px`,
            color: heart.color,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          ♥
        </span>
      ))}

      {PETALS.map((petal, idx) => (
        <span
          key={`petal-${idx}`}
          className="ambient-petal"
          style={{
            left: petal.left,
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
          }}
        />
      ))}

      {SPARKLES.map((sparkle, idx) => (
        <span
          key={`sparkle-${idx}`}
          className="ambient-sparkle"
          style={{
            left: sparkle.left,
            top: sparkle.top,
            animationDuration: `${sparkle.duration}s`,
            animationDelay: `${sparkle.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
