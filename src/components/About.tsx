import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function About() {
  const container = useRef(null);

  useGSAP(() => {
    // Parallax floating shapes
    gsap.to('.shape-1', {
      y: -100,
      rotation: 45,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    });

    gsap.to('.shape-2', {
      y: 150,
      rotation: -30,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    });

    // Text reveal animation
    const splitLines = gsap.utils.toArray('.reveal-line');
    
    splitLines.forEach((line: any) => {
      gsap.fromTo(line, 
        { y: 50, opacity: 0, rotateX: -45 },
        { 
          y: 0, 
          opacity: 1, 
          rotateX: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: line,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

  }, { scope: container });

  return (
    <section ref={container} className="relative w-full min-h-screen bg-bg py-32 px-8 lg:px-24 flex items-center overflow-hidden">
      
      {/* Abstract Shapes */}
      <div className="shape-1 absolute top-20 right-[10%] w-64 h-64 bg-surface rounded-3xl opacity-50 blur-xl pointer-events-none mix-blend-screen shadow-diffuse"></div>
      <div className="shape-2 absolute bottom-10 left-[5%] w-96 h-96 bg-accent opacity-[0.03] rounded-full blur-3xl pointer-events-none mix-blend-screen"></div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 w-full relative z-10">
        
        {/* Left Column: Heading */}
        <div className="md:col-span-4 flex flex-col justify-start layout-column">
          <h3 className="font-sans text-[10px] uppercase tracking-[0.3em] opacity-50 mb-8 border-b border-surface pb-4">
            [ 01 — Philosophy ]
          </h3>
        </div>

        {/* Right Column: Narrative */}
        <div className="md:col-span-8 flex flex-col gap-8 font-serif text-3xl md:text-5xl lg:text-[4rem] leading-[1.1] tracking-tight">
          <div className="overflow-hidden perspective-[1000px] mb-2">
            <p className="reveal-line origin-bottom">
              I believe that websites should not 
            </p>
          </div>
          <div className="overflow-hidden perspective-[1000px] mb-2">
            <p className="reveal-line origin-bottom text-muted">
              be sterile templates. They are living,
            </p>
          </div>
          <div className="overflow-hidden perspective-[1000px] mb-2">
            <p className="reveal-line origin-bottom">
              breathing digital environments
            </p>
          </div>
          <div className="overflow-hidden perspective-[1000px] mb-2">
            <p className="reveal-line origin-bottom flex items-center flex-wrap gap-4">
              <span className="font-sans italic font-light text-accent text-outline-accent text-transparent">engineered</span> to evoke emotion.
            </p>
          </div>
          
          <div className="mt-16 xl:mt-24 w-full max-w-sm md:ml-auto">
             <div className="p-6 bg-surface-hover rounded-2xl shadow-diffuse relative overflow-hidden group">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <p className="font-sans text-sm md:text-base leading-relaxed opacity-80 relative z-10">
                  With a background rooted in traditional design and advanced Fullstack engineering, I bridge the gap between chaotic creativity and strictly typed architecture. No fluff, just pure digital substance.
                </p>
             </div>
          </div>
        </div>

      </div>
    </section>
  );
}
