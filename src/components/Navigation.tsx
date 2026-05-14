import React, { useState, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const container = React.useRef(null);
  const tl = React.useRef<gsap.core.Timeline | null>(null);

  useGSAP(() => {
    // Menu Opening Timeline
    tl.current = gsap.timeline({ paused: true })
      .to('.menu-overlay', {
        clipPath: 'circle(150% at 100% 0%)',
        duration: 1.2,
        ease: 'power4.inOut'
      })
      .fromTo('.menu-item-text', 
        { y: 100, opacity: 0, rotateX: -30 }, 
        { y: 0, opacity: 1, rotateX: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo('.menu-info',
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
        '-=0.5'
      );
  }, { scope: container });

  useEffect(() => {
    if (isOpen) {
      tl.current?.play();
      document.body.style.overflow = 'hidden'; // Stop scroll
    } else {
      tl.current?.reverse();
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  return (
    <div ref={container} className="z-50">
      {/* Floating Menu Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-8 right-8 z-[100] w-14 h-14 rounded-full border border-surface-hover bg-bg/50 backdrop-blur-md flex items-center justify-center hover-target group overflow-hidden mix-blend-difference"
      >
        <div className="flex flex-col gap-1.5 w-6 h-4 relative">
           <span className={`w-full h-[1px] bg-ink transition-transform duration-500 origin-center ${isOpen ? 'translate-y-[3px] rotate-45' : ''}`}></span>
           <span className={`w-full h-[1px] bg-ink transition-transform duration-500 origin-center ${isOpen ? '-translate-y-[4px] -rotate-45' : ''}`}></span>
        </div>
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-accent/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 blur-md -z-10"></div>
      </button>

      {/* Menu Overlay */}
      <div 
        className="menu-overlay fixed inset-0 w-full h-full bg-ink z-[90] flex p-8 md:p-24 overflow-hidden text-bg"
        style={{ clipPath: 'circle(0% at 100% 0%)' }}
      >
        {/* Abstract Background Elements inside Menu */}
        <div className="absolute -bottom-20 -left-20 w-[50vw] h-[50vw] rounded-full bg-accent/10 blur-[100px] pointer-events-none"></div>

        <div className="w-full h-full grid grid-cols-1 md:grid-cols-12 gap-8 items-end relative z-10">
           
           {/* Left Info Columns */}
           <div className="col-span-12 md:col-span-4 flex flex-col justify-between h-full pt-20">
              <div className="menu-info">
                 <h4 className="font-sans text-[10px] uppercase tracking-[0.3em] opacity-40 mb-4 border-b border-bg/10 pb-4 text-bg">
                    [ Navigation Status ]
                 </h4>
                 <p className="font-sans text-xs uppercase tracking-widest font-bold">Online & Tracking</p>
                 <p className="font-sans text-[10px] uppercase tracking-widest opacity-50 mt-1">v.2.0.4.52</p>
              </div>

              <div className="menu-info hidden md:block">
                 <h4 className="font-sans text-[10px] uppercase tracking-[0.3em] opacity-40 mb-4 border-b border-bg/10 pb-4 text-bg">
                    [ Currently Based In ]
                 </h4>
                 <p className="font-serif italic text-xl">Jakarta, Indonesia</p>
                 <p className="font-sans text-[10px] uppercase tracking-widest opacity-50 mt-1">Open to global relocation</p>
              </div>
           </div>

           {/* Right Nav Links */}
           <div className="col-span-12 md:col-span-8 flex flex-col items-end gap-2 text-right w-full justify-end pb-12">
              {[
                { title: 'Index', hash: '#top' },
                { title: 'Philosophy', hash: '#about' },
                { title: 'Selected Works', hash: '#works' },
                { title: 'Capabilities', hash: '#skills' },
                { title: 'Connect', hash: '#contact' }
              ].map((link, i) => (
                <div key={i} className="overflow-hidden perspective-[1000px] w-full text-right group">
                   <a 
                     href={link.hash} 
                     onClick={() => setIsOpen(false)}
                     className="menu-item-text hover-target inline-block font-sans font-black text-[12vw] md:text-[6vw] uppercase leading-[0.8] tracking-tighter text-bg hover:text-accent transition-colors duration-500 origin-bottom"
                   >
                     {link.title}
                     {/* Decorative line visible on hover */}
                     <div className="h-1 w-full bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-right mt-2"></div>
                   </a>
                </div>
              ))}
           </div>

        </div>
      </div>
    </div>
  );
}
