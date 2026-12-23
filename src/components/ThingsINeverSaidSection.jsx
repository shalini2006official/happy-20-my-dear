import React from 'react';
import { Heart, Sparkles } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const UNSPOKEN_MESSAGES = [
  "You're the best part of my life as a friend.",
  "I'm really scared of losing youuuu.",
  'I got jealous when you give the same level of attention to someone else.',
  'Honestly, I feel happy when you share every small thing with me.',
  "I'm really sorry if I've ever hurt you in any way or at any point.",
];

export default function ThingsINeverSaidSection() {
  return (
    <section className="section-wrapper unspoken-section" id="things-i-never-said">
      <div className="section-inner">
        <RevealOnScroll>
          <div className="section-header">
            <div className="section-eyebrow">
              <Sparkles size={13} />
              <span>Chapter 03</span>
            </div>
            <h2 className="section-title">Things I Never Said</h2>
            <p className="section-subtitle">
              Honest little feelings I kept tucked away in my heart
            </p>
          </div>
        </RevealOnScroll>

        <div className="unspoken-list">
          {UNSPOKEN_MESSAGES.map((message, idx) => (
            <RevealOnScroll key={idx} delay={idx * 100}>
              <div className="unspoken-card">
                <div className="unspoken-heart" aria-hidden="true">
                  <Heart size={18} fill="currentColor" />
                </div>
                <p className="unspoken-text">{message}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
