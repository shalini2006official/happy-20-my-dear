import React, { useEffect, useMemo, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  X,
} from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

// Automatically detect all supported images and videos inside /photos folder
const photoModules = import.meta.glob(
  '/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const videoModules = import.meta.glob(
  '/photos/*.{mp4,webm,mov,MP4,WEBM,MOV}',
  { eager: true, import: 'default' }
);

const CAPTIONS = [
  'A memory to keep forever ❤️',
  'Always my favorite person ✨',
  'Smiles that mean the world 🌸',
  'Moments I never want to forget 💌',
  'Pure happiness in one frame ❤️',
  'Forever my comfort person 💕',
];

export default function MemoriesSection() {
  const photos = useMemo(() => {
    const entries = Object.entries(photoModules).sort(([pathA], [pathB]) =>
      pathA.localeCompare(pathB)
    );
    return entries.map(([path, src], index) => {
      const filename = path.split('/').pop() || `Memory ${index + 1}`;
      // Neat balanced grid:
      // For 5 photos: 2 large + 3 regular. For 6 or multiples of 3: clean 3-column rows.
      const isLarge = entries.length === 5 ? index < 2 : false;
      return {
        id: path,
        type: 'image',
        src,
        alt: `Our memory - ${filename}`,
        caption: CAPTIONS[index % CAPTIONS.length],
        isLarge,
        tilt: index % 2 === 0 ? 'tilt-left' : 'tilt-right',
      };
    });
  }, []);

  const videos = useMemo(() => {
    return Object.entries(videoModules)
      .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
      .map(([path, src], index) => ({
        id: path,
        type: 'video',
        src,
        caption: `A special moment in motion ❤️`,
        index,
      }));
  }, []);

  const allMedia = useMemo(() => [...photos, ...videos], [photos, videos]);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % allMedia.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + allMedia.length) % allMedia.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, allMedia.length]);

  const activeItem = activeIndex !== null ? allMedia[activeIndex] : null;

  return (
    <section className="section-wrapper memories-section" id="memories">
      <div className="section-inner">
        <RevealOnScroll>
          <div className="section-header">
            <div className="section-eyebrow">
              <Camera size={13} />
              <span>Chapter 02</span>
            </div>
            <h2 className="section-title">Our Beautiful Memories</h2>
            <p className="section-subtitle">
              Every picture holds a laugh, a story, and a piece of us
            </p>
          </div>
        </RevealOnScroll>

        {photos.length > 0 ? (
          <div className="scrapbook-grid">
            {photos.map((photo, index) => (
              <RevealOnScroll
                key={photo.id}
                delay={index * 90}
                className={`polaroid-card ${photo.isLarge ? 'is-large' : ''} ${photo.tilt}`}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveIndex(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(index);
                    }
                  }}
                  aria-label={`View photo: ${photo.caption}`}
                >
                  <div className="washi-tape" aria-hidden="true" />
                  <div className="polaroid-frame">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="polaroid-img"
                      loading="lazy"
                    />
                    <div className="polaroid-overlay">
                      <span className="polaroid-zoom-pill">
                        <Maximize2 size={12} />
                        <span>View</span>
                      </span>
                    </div>
                  </div>
                  <p className="polaroid-caption">{photo.caption}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        ) : (
          <div className="empty-memories-grid">
            {[1, 2, 3].map((slot) => (
              <div className="placeholder-polaroid" key={slot}>
                <div className="placeholder-box">
                  <Camera size={32} />
                  <p>Add your photos to the &ldquo;photos&rdquo; folder</p>
                </div>
                <p className="polaroid-caption">A memory to keep forever ❤️</p>
              </div>
            ))}
          </div>
        )}

        {videos.length > 0 && (
          <div className="video-memories-wrapper">
            {videos.map((video, vIdx) => (
              <RevealOnScroll
                key={video.id}
                delay={150}
                className="polaroid-video-card"
              >
                <div className="washi-tape" aria-hidden="true" />
                <div className="video-badge">
                  <Film size={14} />
                  <span>Special Video Memory</span>
                </div>
                <div className="polaroid-video-frame">
                  <video
                    src={video.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="polaroid-video"
                  />
                </div>
                <div className="video-footer-row">
                  <p className="polaroid-caption" style={{ marginTop: 0 }}>
                    {video.caption}
                  </p>
                  <button
                    type="button"
                    className="video-expand-btn"
                    onClick={() => setActiveIndex(photos.length + vIdx)}
                  >
                    <Maximize2 size={14} />
                    <span>Full Screen</span>
                  </button>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        )}
      </div>

      {activeItem && (
        <div
          className="lightbox-backdrop"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Media lightbox"
        >
          <button
            type="button"
            className="lightbox-btn lightbox-close"
            onClick={() => setActiveIndex(null)}
            aria-label="Close media viewer"
          >
            <X size={22} />
          </button>

          {allMedia.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox-btn lightbox-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex(
                    (activeIndex - 1 + allMedia.length) % allMedia.length
                  );
                }}
                aria-label="Previous item"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                className="lightbox-btn lightbox-next"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((activeIndex + 1) % allMedia.length);
                }}
                aria-label="Next item"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            {activeItem.type === 'video' ? (
              <video
                src={activeItem.src}
                controls
                autoPlay
                playsInline
                className="lightbox-img"
              />
            ) : (
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="lightbox-img"
              />
            )}
            <p className="lightbox-caption">{activeItem.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
