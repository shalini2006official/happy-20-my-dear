import React, { useState } from 'react';
import { ChevronDown, Flame, Sparkles, Wind } from 'lucide-react';

export default function HeroSection({ onScrollNext, onBlowCandles }) {
  const [candlesBlown, setCandlesBlown] = useState(false);

  const handleBlow = () => {
    if (!candlesBlown) {
      setCandlesBlown(true);
      if (onBlowCandles) onBlowCandles();
    } else {
      setCandlesBlown(false);
    }
  };

  return (
    <section className="hero-section" id="hero">
      <div className="hero-glow left" aria-hidden="true" />
      <div className="hero-glow right" aria-hidden="true" />

      <div className="hero-card">
        <div className="hero-pill">
          <Sparkles size={14} />
          <span>Happy 20 My Dear</span>
        </div>

        <h1 className="hero-title">Happy Birthday daa! ❤️</h1>
        <p className="hero-subtitle">
          Celebrating 20 years of your beautiful smile and our unforgettable bond
        </p>

        <div
          className={`cake-container ${candlesBlown ? 'is-blown' : ''}`}
          aria-label="Animated birthday cake"
          onClick={handleBlow}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleBlow();
            }
          }}
          title={candlesBlown ? 'Click to relight candles' : 'Click to blow out the candles'}
        >
          <svg
            className="cake-svg"
            viewBox="0 0 220 205"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Cake Plate */}
            <ellipse cx="110" cy="180" rx="88" ry="13" fill="#F3D5DF" />
            <ellipse cx="110" cy="177" rx="82" ry="10" fill="#FFFFFF" />

            {/* Bottom Tier */}
            <rect
              x="44"
              y="128"
              width="132"
              height="46"
              rx="14"
              fill="url(#cakeBottom)"
            />
            <path
              d="M44 138 C54 150, 66 150, 76 138 C86 152, 98 152, 110 138 C122 152, 134 152, 144 138 C154 150, 166 150, 176 138 L176 128 L44 128 Z"
              fill="#FFF8FB"
            />

            {/* Top Tier */}
            <rect
              x="64"
              y="84"
              width="92"
              height="46"
              rx="14"
              fill="url(#cakeTop)"
            />
            <path
              d="M64 94 C74 106, 86 106, 95 94 C104 108, 116 108, 125 94 C134 106, 146 106, 156 94 L156 84 L64 84 Z"
              fill="#FFFFFF"
            />

            {/* Decorative Rose-Gold Pearls */}
            <circle cx="62" cy="162" r="3.5" fill="#E5B8AD" />
            <circle cx="86" cy="162" r="3.5" fill="#FFFFFF" />
            <circle cx="110" cy="162" r="4" fill="#E5B8AD" />
            <circle cx="134" cy="162" r="3.5" fill="#FFFFFF" />
            <circle cx="158" cy="162" r="3.5" fill="#E5B8AD" />

            {/* "20" Badge */}
            <text
              x="110"
              y="117"
              textAnchor="middle"
              fill="#9E5F55"
              fontFamily="Playfair Display, serif"
              fontWeight="700"
              fontSize="16"
            >
              20
            </text>

            {/* Candles */}
            <rect x="83" y="52" width="7" height="32" rx="3.5" fill="#FAD2E1" />
            <rect x="106.5" y="46" width="7" height="38" rx="3.5" fill="#E5B8AD" />
            <rect x="130" y="52" width="7" height="32" rx="3.5" fill="#FAD2E1" />

            {/* Candle Flames or Blown Smoke */}
            {!candlesBlown ? (
              <>
                <g className="candle-flame">
                  <path
                    d="M86.5 33 C82 40, 82 47, 86.5 49 C91 47, 91 40, 86.5 33 Z"
                    fill="#FFB74D"
                  />
                  <path
                    d="M86.5 38 C84.5 42, 84.5 46, 86.5 47.5 C88.5 46, 88.5 42, 86.5 38 Z"
                    fill="#FFF59D"
                  />
                </g>

                <g className="candle-flame delay-1">
                  <path
                    d="M110 26 C105 34, 105 42, 110 44 C115 42, 115 34, 110 26 Z"
                    fill="#FFA726"
                  />
                  <path
                    d="M110 31 C107.8 36, 107.8 40.5, 110 42 C112.2 40.5, 112.2 36, 110 31 Z"
                    fill="#FFF9C4"
                  />
                </g>

                <g className="candle-flame delay-2">
                  <path
                    d="M133.5 33 C129 40, 129 47, 133.5 49 C138 47, 138 40, 133.5 33 Z"
                    fill="#FFB74D"
                  />
                  <path
                    d="M133.5 38 C131.5 42, 131.5 46, 133.5 47.5 C135.5 46, 135.5 42, 133.5 38 Z"
                    fill="#FFF59D"
                  />
                </g>
              </>
            ) : (
              <g className="candle-smoke-group">
                <path
                  className="smoke-wisp"
                  d="M86.5 48 C83 40, 90 32, 85 22"
                  stroke="#D7B2C0"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  className="smoke-wisp delay-1"
                  d="M110 42 C114 33, 106 25, 111 15"
                  stroke="#D7B2C0"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  className="smoke-wisp delay-2"
                  d="M133.5 48 C130 40, 137 32, 132 22"
                  stroke="#D7B2C0"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            )}

            <defs>
              <linearGradient id="cakeBottom" x1="44" y1="128" x2="176" y2="174" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFC2D9" />
                <stop offset="1" stopColor="#F28AB2" />
              </linearGradient>
              <linearGradient id="cakeTop" x1="64" y1="84" x2="156" y2="130" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFDCE9" />
                <stop offset="1" stopColor="#FFB3CE" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="cake-actions">
          <button
            type="button"
            className="btn-blow-candle"
            onClick={handleBlow}
          >
            {candlesBlown ? (
              <>
                <Flame size={17} />
                <span>Relight Candles ✨</span>
              </>
            ) : (
              <>
                <Wind size={17} />
                <span>Blow the Candles 🎂</span>
              </>
            )}
          </button>

          {candlesBlown && (
            <p className="wish-banner">
              Make a wish, En Thangoo! May your 20s be filled with endless smiles ❤️😘
            </p>
          )}
        </div>

        <button
          type="button"
          className="scroll-cue"
          onClick={onScrollNext}
        >
          <span>Scroll through our memories</span>
          <ChevronDown size={18} />
        </button>
      </div>
    </section>
  );
}
