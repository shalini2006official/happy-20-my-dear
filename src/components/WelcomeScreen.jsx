import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function WelcomeScreen({ isOpen, onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleTriggerOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 450);
  };

  return (
    <div
      className={`welcome-screen ${isOpen ? 'is-leaving' : ''}`}
      aria-hidden={isOpen}
    >
      <div className="welcome-card">
        <div className="welcome-badge">
          <Sparkles size={14} />
          <span>A Special 20th Birthday Surprise</span>
        </div>

        <h1 className="welcome-heading">This is for youu en thangooo ❤️😘</h1>
        <p className="welcome-subheading">
          Someone has made something special just for you...
        </p>

        <div className="envelope-stage">
          <div
            className={`magic-envelope ${isOpening ? 'is-opening' : ''}`}
            onClick={handleTriggerOpen}
            role="button"
            tabIndex={0}
            aria-label="Open birthday envelope"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleTriggerOpen();
              }
            }}
          >
            <div className="envelope-body">
              <div className="envelope-flap" />
              <div className="envelope-letter-peek">
                <div className="envelope-letter-line" />
                <div className="envelope-letter-line short" />
              </div>
              <div className="envelope-pocket" />
            </div>
            <div className="wax-seal" aria-hidden="true">
              ❤️
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn-surprise"
          onClick={handleTriggerOpen}
        >
          Open Your Surprise 💌
        </button>
      </div>
    </div>
  );
}
