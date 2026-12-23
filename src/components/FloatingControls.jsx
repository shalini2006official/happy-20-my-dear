import React, { useEffect, useState } from 'react';
import { ArrowUp, Music, Pause } from 'lucide-react';
import { musicPlayer } from '../utils/musicPlayer';

export default function FloatingControls() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    musicPlayer.init((playing) => {
      setIsPlaying(playing);
    });

    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleToggleMusic = () => {
    const nextState = musicPlayer.toggle();
    setIsPlaying(nextState);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="floating-controls">
      <button
        type="button"
        className={`floating-btn ${isPlaying ? 'is-playing' : ''}`}
        onClick={handleToggleMusic}
        aria-label={
          isPlaying
            ? 'Pause Thalaivar Romance music'
            : 'Play Thalaivar Romance music'
        }
        title={isPlaying ? 'Pause Music' : 'Play Thalaivar Romance'}
      >
        {isPlaying ? <Pause size={18} /> : <Music size={18} />}
        <span className="music-label">
          {isPlaying ? 'Playing: Thalaivar Romance' : 'Thalaivar Romance 🎵'}
        </span>
      </button>

      {showTop && (
        <button
          type="button"
          className="floating-btn icon-only"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={19} />
        </button>
      )}
    </div>
  );
}
