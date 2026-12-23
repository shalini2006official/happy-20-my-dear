import React from 'react';
import { Heart, Sparkles, Smile, MessageCircleHeart, GraduationCap } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

const BOND_MESSAGES = [
  {
    text: "I'm really lucky and feel so special to have you as my bestest friend.",
    icon: Sparkles,
  },
  {
    text: "I still don't know how we became this close.",
    icon: Heart,
  },
  {
    text: 'I get emotionally attached to you so much, and I feel extremely comfortable with you.',
    icon: MessageCircleHeart,
  },
  {
    text: 'Thank you so much for listening to all my stupid talks and handling my anger.',
    icon: Smile,
  },
  {
    text: 'You have honestly made my entire college life so much happier.',
    icon: GraduationCap,
    featured: true,
  },
];

export default function SpecialBondSection() {
  return (
    <section className="section-wrapper" id="special-bond">
      <div className="section-inner">
        <RevealOnScroll>
          <div className="section-header">
            <div className="section-eyebrow">
              <Heart size={13} />
              <span>Chapter 01</span>
            </div>
            <h2 className="section-title">Our Special Bond</h2>
            <p className="section-subtitle">
              Little pieces of my heart, written just for you
            </p>
          </div>
        </RevealOnScroll>

        <div className="bond-grid">
          {BOND_MESSAGES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <RevealOnScroll
                key={idx}
                delay={idx * 90}
                className={`bond-card ${item.featured ? 'is-featured' : ''}`}
              >
                <div className="bond-card-top">
                  <div className="bond-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <span className="bond-number">0{idx + 1}</span>
                </div>
                <p className="bond-text">{item.text}</p>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
