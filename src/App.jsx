import React, { useRef, useState } from 'react';
import AmbientLayer from './components/AmbientLayer';
import ScrollProgress from './components/ScrollProgress';
import FloatingControls from './components/FloatingControls';
import WelcomeScreen from './components/WelcomeScreen';
import HeroSection from './components/HeroSection';
import SpecialBondSection from './components/SpecialBondSection';
import MemoriesSection from './components/MemoriesSection';
import ThingsINeverSaidSection from './components/ThingsINeverSaidSection';
import PromiseSection from './components/PromiseSection';
import FinalSurpriseSection from './components/FinalSurpriseSection';
import Footer from './components/Footer';
import { launchConfettiBurst } from './utils/confetti';

export default function App() {
  const [opened, setOpened] = useState(false);
  const confettiCanvasRef = useRef(null);

  const handleOpenSurprise = () => {
    setOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.setTimeout(() => {
      launchConfettiBurst(confettiCanvasRef.current, 110);
    }, 300);
  };

  const handleScrollToBond = () => {
    const el = document.getElementById('special-bond');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFinalReveal = () => {
    launchConfettiBurst(confettiCanvasRef.current, 85);
  };

  return (
    <>
      <ScrollProgress />
      <AmbientLayer />
      <canvas
        ref={confettiCanvasRef}
        className="confetti-canvas"
        aria-hidden="true"
      />

      <WelcomeScreen isOpen={opened} onOpen={handleOpenSurprise} />

      <main className={`site-content ${opened ? 'is-visible' : ''}`}>
        <HeroSection
          onScrollNext={handleScrollToBond}
          onBlowCandles={handleFinalReveal}
        />
        <SpecialBondSection />
        <MemoriesSection />
        <ThingsINeverSaidSection />
        <PromiseSection />
        <FinalSurpriseSection onReveal={handleFinalReveal} />
        <Footer />
      </main>

      {opened && <FloatingControls />}
    </>
  );
}
