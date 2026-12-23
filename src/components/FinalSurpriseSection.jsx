import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

export default function FinalSurpriseSection({ onReveal }) {
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    setRevealed(true);
    if (onReveal) onReveal();
  };

  return (
    <section className="final-section" id="final-surprise">
      <div className="final-glow-orb" aria-hidden="true" />

      <div className="final-card">
        <RevealOnScroll>
          <div className="section-eyebrow">
            <Sparkles size={13} />
            <span>Final Chapter</span>
          </div>

          {!revealed ? (
            <div>
              <h2 className="section-title" style={{ marginBottom: '16px' }}>
                Before You Go...
              </h2>
              <p
                className="section-subtitle"
                style={{ marginBottom: '32px' }}
              >
                There is one last message waiting from the bottom of my heart
              </p>
              <button
                type="button"
                className="btn-surprise"
                onClick={handleReveal}
              >
                One Last Thing... 💌
              </button>
            </div>
          ) : (
            <div className="final-revealed-box">
              <div
                style={{
                  display: 'inline-flex',
                  padding: '12px',
                  borderRadius: '50%',
                  background: 'rgba(255, 214, 232, 0.65)',
                  color: '#d95c8a',
                  marginBottom: '20px',
                }}
                aria-hidden="true"
              >
                <Heart size={28} fill="currentColor" />
              </div>

              <p className="final-message">
                Idha nee read panra ella time-um kandippa naan un kooda irukka
                maatten da... But eppovum sirichitte, sandhoshama iru. Adhu
                mattum podhum enakku. ❤️
              </p>

              <p className="final-message" style={{ marginTop: '-8px' }}>
                Irundhalu konjoo alaga porandhurukalammm😣,
                <br />
                Miss panitenn❤️😭
              </p>

              <p className="final-love">Love you! ❤️🫂🧿</p>
            </div>
          )}
        </RevealOnScroll>
      </div>
    </section>
  );
}
