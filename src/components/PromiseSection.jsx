import React from 'react';
import { Feather, Heart } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';

export default function PromiseSection() {
  return (
    <section className="section-wrapper promise-section" id="promise">
      <div className="section-inner">
        <RevealOnScroll>
          <div className="section-header">
            <div className="section-eyebrow">
              <Feather size={13} />
              <span>Chapter 04</span>
            </div>
            <h2 className="section-title">A Promise From Me</h2>
            <p className="section-subtitle">
              Sealed with gratitude, care, and a forever friendship
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={120}>
          <div className="letter-envelope-wrapper">
            <div className="letter-envelope-back">
              <div className="letter-paper">
                <div className="letter-seal-top" aria-hidden="true">
                  <Heart size={20} fill="currentColor" />
                </div>

                <p className="letter-salutation">My Dear Best Friend,</p>

                <div className="letter-lines">
                  <p className="letter-line">
                    I won&apos;t forget you till the end of my life, with or
                    without conversation.
                  </p>
                  <p className="letter-line">
                    Be happy and stay strong. I&apos;m always with you in every
                    situation.
                  </p>
                  <p className="letter-line">You mean a lot to meee.</p>
                  <p className="letter-line">
                    Be with me as long as you can chellooooo ❤️😭🥹 .. Love
                    youuu
                  </p>
                </div>

                <p className="letter-signoff">Always yours, forever ❤️ </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
