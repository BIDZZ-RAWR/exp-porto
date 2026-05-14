import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import CustomCursor from './components/CustomCursor';
import NoiseOverlay from './components/NoiseOverlay';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Showcase from './components/Showcase';
import Skills from './components/Skills';
import Contact from './components/Contact';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <main id="top" className="min-h-screen bg-bg text-ink relative font-sans overflow-x-hidden selection:bg-accent selection:text-bg">
      <CustomCursor />
      <NoiseOverlay />
      <Navigation />
      
      <Hero />
      <div id="about"><About /></div>
      <Showcase />
      <div id="skills"><Skills /></div>
      <Contact />
      
    </main>
  );
}
