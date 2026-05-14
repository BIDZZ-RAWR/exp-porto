import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Skills() {
  const container = useRef(null);

  useGSAP(() => {
    // Ticker Marquee Directional Scroll
    gsap.to('.marquee-left', {
      xPercent: -50,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      }
    });

    gsap.to('.marquee-right', {
      xPercent: 50,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      }
    });
  }, { scope: container });

  const techStack = "REACT / THREE.JS / GSAP / NEXT.JS / TAILWIND / WEBGL / TYPESCRIPT / NODE.JS / UI ARCHITECTURE / CREATIVE CODING /";

  return (
    <section ref={container} className="relative w-full py-32 bg-bg overflow-hidden flex flex-col justify-center min-h-[50vh]">
      
      <div className="relative z-10 flex flex-col gap-8 md:gap-16">
        
        {/* Top Marquee (Moves Left) */}
        <div className="flex whitespace-nowrap overflow-hidden">
          <div className="marquee-left flex whitespace-nowrap text-[12vw] md:text-[8vw] font-serif font-black uppercase text-ink opacity-20 tracking-tight leading-none italic">
            <span>{techStack} {techStack} {techStack}</span>
          </div>
        </div>

        {/* Middle Interactive Highlight */}
        <div className="w-full flex justify-center py-12">
           <div className="text-center max-w-2xl px-6 relative cursor-pointer group hover-target">
              <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-1000 origin-center pointer-events-none"></div>
              <h3 className="font-sans text-xl md:text-3xl lg:text-4xl font-bold uppercase tracking-widest text-ink group-hover:text-accent transition-colors duration-500 relative z-10">
                Design Engineered for the Web.
              </h3>
              <p className="font-serif mt-6 text-muted group-hover:text-ink/70 transition-colors duration-500 text-sm md:text-base">
                Tools change, but fundamentals remain. I focus on deep architectural decisions and pixel-perfect execution regardless of the framework.
              </p>
           </div>
        </div>

        {/* Bottom Marquee (Moves Right) */}
        <div className="flex whitespace-nowrap overflow-hidden justify-end">
          <div className="marquee-right flex whitespace-nowrap text-[12vw] md:text-[8vw] font-sans font-black uppercase text-transparent text-outline opacity-20 tracking-tight leading-none transform -translate-x-1/2">
            <span>{techStack} {techStack} {techStack}</span>
          </div>
        </div>

      </div>
    </section>
  );
}
