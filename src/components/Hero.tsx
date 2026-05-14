import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Hero() {
  const container = React.useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.fromTo('.kinetic-text', 
      { opacity: 0, scale: 0.8, rotation: -20 },
      { opacity: 0.05, scale: 1, rotation: -15, duration: 2, ease: "power3.out" }
    )
    .fromTo('.hero-word',
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "expo.out" },
      "-=1.5"
    )
    .fromTo('.nav-element',
      { x: -50, opacity: 0 },
      { x: 0, opacity: 0.5, duration: 1, stagger: 0.1, ease: "power2.out" },
      "-=1"
    )
    .fromTo('.status-element',
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power2.out" },
      "-=1"
    )
    .fromTo('.cta-button',
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.5)" },
      "-=1.2"
    );

    gsap.to('.kinetic-text', {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });

    gsap.to('.hero-content', {
      yPercent: 30,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });
  }, { scope: container });

  return (
    <section ref={container} className="relative w-full h-screen grid grid-cols-12 grid-rows-12 pt-8 pb-8 px-8 lg:px-12 bg-bg overflow-hidden border-b border-surface">
      
      {/* Background Kinetic Label */}
      <h1 className="kinetic-text absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] leading-none font-black text-ink opacity-5 tracking-tighter pointer-events-none select-none z-0 whitespace-nowrap">
        EXPERIMENTAL
      </h1>

      {/* Top Status Bar */}
      <div className="status-element col-span-10 col-start-2 row-start-1 flex justify-between items-start text-[10px] uppercase tracking-[0.2em] font-sans z-10">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
          <span className="opacity-70">Available for Freelance</span>
        </div>
        <div className="text-right opacity-70">
          Jakarta, ID <br/>
          Latitude: -6.2088
        </div>
      </div>

      {/* Vertical Navigation Lines */}
      <nav className="nav-vertical col-start-1 row-start-2 row-end-12 flex flex-col justify-between items-center writing-vertical rotate-180 text-[10px] uppercase tracking-[0.3em] font-sans opacity-50 z-10 custom-cursor-target">
        <span className="nav-element hover:text-accent transition-colors duration-300 cursor-pointer">Portfolio — 2026</span>
        <span className="nav-element hover:text-accent transition-colors duration-300 cursor-pointer">Index / Works / Labs</span>
        <span className="nav-element hover:text-accent transition-colors duration-300 cursor-pointer">Scroll for Chaos</span>
      </nav>

      {/* Circle CTA */}
      <div className="cta-button col-start-11 col-span-2 row-start-2 flex justify-end z-20">
        <a href="#contact" className="hover-target group w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-surface hover:bg-accent flex items-center justify-center transition-all duration-500 shadow-diffuse hover:shadow-accent-hover text-accent hover:text-bg">
          <div className="text-[10px] sm:text-xs uppercase font-bold tracking-widest text-center flex flex-col items-center gap-1 group-hover:scale-110 transition-transform duration-500">
            Start <br/> Project
          </div>
        </a>
      </div>

      {/* Main Hero Text */}
      <div className="hero-content col-start-2 col-span-11 sm:col-start-3 sm:col-span-9 row-start-4 row-end-10 flex flex-col justify-center z-10 select-none">
        <div className="overflow-hidden">
          <h2 className="hero-word text-[12vw] sm:text-[9vw] leading-[0.8] font-sans font-black tracking-tighter uppercase transition-colors hover:text-accent duration-300">
            Creative
          </h2>
        </div>
        <div className="overflow-hidden">
          <h2 className="hero-word text-[12vw] sm:text-[9vw] leading-[0.8] font-serif italic tracking-tight text-outline pr-4">
            Architect
          </h2>
        </div>
        <div className="overflow-hidden">
          <h2 className="hero-word text-[12vw] sm:text-[9vw] leading-[0.8] font-sans font-black tracking-tighter uppercase text-accent drop-shadow-lg">
            & Developer
          </h2>
        </div>
      </div>

      {/* Bottom Info Block */}
      <div className="status-element col-start-2 col-span-8 sm:col-start-3 sm:col-span-5 row-start-11 row-end-13 flex flex-col justify-end pb-4 z-10 w-full max-w-sm">
        <p className="font-sans text-xs uppercase tracking-widest mb-2 font-bold opacity-100 border-t border-surface-hover pt-4">
          Crafting Digital Substance
        </p>
        <p className="font-serif text-sm sm:text-base leading-relaxed opacity-70">
          Breaking the grid to build better experiences. A multi-disciplinary creative focused on high-end motion and experimental interfaces that feel human.
        </p>
      </div>

    </section>
  );
}
