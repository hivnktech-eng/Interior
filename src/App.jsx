import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import HeroScene from './components/HeroScene';
import SpacesSection from './components/SpacesSection';
import PortfolioSection from './components/PortfolioSection';
import BeforeAfterSection from './components/BeforeAfterSection';
import ProcessSection from './components/ProcessSection';
import StudioSection from './components/StudioSection';
import ContactSection from './components/ContactSection';
import './App.css';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  const handleLoadComplete = () => {
    setLoaded(true);
    // Small delay before hero content appears
    setTimeout(() => setHeroVisible(true), 200);
  };

  // Lenis smooth scroll
  useEffect(() => {
    if (!loaded) return;
    let lenis;
    import('@studio-freight/lenis').then(({ default: Lenis }) => {
      lenis = new Lenis({
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
      });

      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    });

    return () => {
      if (lenis) lenis.destroy();
    };
  }, [loaded]);

  return (
    <>
      {/* Grain overlay - always visible */}
      <div className="grain-overlay" />

      {/* Custom cursor */}
      <CustomCursor />

      {/* Loading screen */}
      <AnimatePresence>
        {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}
      </AnimatePresence>

      {/* Main site */}
      {loaded && (
        <>
          <Navbar />
          <main>
            <HeroScene visible={heroVisible} />
            <SpacesSection />
            <PortfolioSection />
            <BeforeAfterSection />
            <ProcessSection />
            <StudioSection />
            <ContactSection />
          </main>
        </>
      )}
    </>
  );
}
