import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Contact() {
  const container = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  // Magnetic button effect manually in React
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * 0.4; // 0.4 determines strength
    const y = (e.clientY - top - height / 2) * 0.4;
    
    gsap.to(buttonRef.current, {
      x, y,
      duration: 1,
      ease: "power3.out"
    });
  };

  const handleMouseLeave = () => {
    if (!buttonRef.current) return;
    gsap.to(buttonRef.current, {
      x: 0, y: 0,
      duration: 1,
      ease: "elastic.out(1, 0.3)"
    });
  };

  useGSAP(() => {
    gsap.fromTo('.footer-text',
      { y: 150, opacity: 0 },
      { 
        y: 0, 
        opacity: 1,
        duration: 1.5,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 70%",
        }
      }
    );
  }, { scope: container });

  return (
    <section ref={container} id="contact" className="relative w-full min-h-screen bg-bg text-ink flex flex-col justify-between pt-32 pb-8 px-8 lg:px-24 overflow-hidden border-t border-surface z-20">
      
      {/* Massive Background Shape */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[50vh] bg-accent opacity-[0.03] blur-[150px] rounded-[100%] pointer-events-none mix-blend-screen"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10">
        <div>
           <h4 className="font-sans text-[10px] uppercase tracking-[0.3em] opacity-50 mb-12">
             [ 03 — Collaborate ]
           </h4>
           <div className="overflow-hidden mb-2">
             <h2 className="footer-text font-serif italic text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[0.9]">
               Let's build
             </h2>
           </div>
           <div className="overflow-hidden mb-2">
             <h2 className="footer-text font-sans font-black text-5xl md:text-7xl lg:text-8xl tracking-tighter uppercase leading-[0.9] text-accent drop-shadow-md">
               Something 
             </h2>
           </div>
           <div className="overflow-hidden">
             <h2 className="footer-text font-serif italic text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[0.9] text-outline">
               Memorable.
             </h2>
           </div>
        </div>

        <div className="flex flex-col items-start md:items-end justify-center relative">
           
           {/* Magnetic Button Wrapper */}
           <div 
             className="w-full h-64 md:w-64 flex justify-center items-center cursor-pointer"
             onMouseMove={handleMouseMove}
             onMouseLeave={handleMouseLeave}
           >
              <div 
                ref={buttonRef} 
                className="hover-target w-32 h-32 md:w-40 md:h-40 rounded-full border border-surface bg-surface-hover hover:bg-accent flex items-center justify-center transition-colors duration-500 group shadow-diffuse hover:shadow-accent-hover"
              >
                 <a href="mailto:hello@example.com" className="font-sans text-[10px] md:text-xs uppercase font-bold tracking-[0.2em] group-hover:text-bg transition-colors duration-300 pointer-events-none text-center">
                    Initiate <br/> Sequence
                 </a>
              </div>
           </div>

        </div>
      </div>

      <div className="w-full flex justify-between items-end mt-24 border-t border-surface pt-8 relative z-10 font-sans text-[10px] uppercase tracking-widest opacity-50 flex-wrap gap-4">
        <div>
          <span>© 2026 // ALL RIGHTS RESERVED</span>
        </div>
        <div className="flex gap-8">
          <a href="#" className="hover-target hover:text-accent transition-colors">TWITCH</a>
          <a href="#" className="hover-target hover:text-accent transition-colors">GITHUB</a>
          <a href="#" className="hover-target hover:text-accent transition-colors">X.COM</a>
        </div>
      </div>
    </section>
  );
}
