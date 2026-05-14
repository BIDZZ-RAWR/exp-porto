import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function Showcase() {
  const container = useRef(null);
  const wrapperRef = useRef<HTMLElement>(null);
  
  useGSAP(() => {
    // Determine the total scroll distance based on the number of panels
    const sections = gsap.utils.toArray('.project-panel');
    const scrollTween = gsap.to(sections, {
      xPercent: -100 * (sections.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: wrapperRef.current,
        pin: true,
        scrub: 1,
        // Calculate exact snapping ends
        end: () => "+=" + (wrapperRef.current?.offsetWidth || 0),
      }
    });

    // Dramatic Project Reveal using Clip-Path and Scale
    sections.forEach((panel: any) => {
      const pC = panel.querySelector('.project-card');
      const innerContent = panel.querySelector('.project-bg');
      const title = panel.querySelector('.project-title');
      const metadata = panel.querySelector('.project-md');

      // The card itself starts small and expands
      gsap.fromTo(pC,
        { scale: 0.8, clipPath: 'inset(20% 20% 20% 20% round 2rem)' },
        {
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0% round 2rem)',
          duration: 1.5,
          ease: "power4.out",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: scrollTween,
            start: "left center",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Inner background zooms out slightly
      gsap.fromTo(innerContent,
        { scale: 1.2 },
        {
          scale: 1,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: scrollTween,
            start: "left center",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Title kinetic reveal
      gsap.fromTo(title.querySelectorAll('.char'),
        { y: 150, rotateX: -90, opacity: 0 },
        {
          y: 0,
          rotateX: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.05,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: scrollTween,
            start: "left 60%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Metadata delayed reveal
      gsap.fromTo(metadata,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: 0.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: scrollTween,
            start: "left 60%",
            toggleActions: "play none none reverse"
          }
        }
      );

    });

  }, { scope: wrapperRef });

  const projects = [
    { title: "AESTHETIK.OS", tag: "WebGL / React", year: "2026", color: "bg-[#111111]", img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3' },
    { title: "NEON.LABS", tag: "Creative Coding", year: "2025", color: "bg-[#141414]", img: 'https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3' },
    { title: "VOID.STUDIO", tag: "E-Commerce", year: "2025", color: "bg-[#181818]", img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2564&ixlib=rb-4.0.3' },
    { title: "KINETIC.SYS", tag: "Data Viz", year: "2024", color: "bg-[#0c0c0c]", img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2670&ixlib=rb-4.0.3' }
  ];

  // Utility to wrap chars for kinetic anim
  const wrapChars = (str: string) => {
    return str.split('').map((char, i) => (
      <span key={i} className="char inline-block">{char === " " ? "\u00A0" : char}</span>
    ));
  };

  return (
    <section id="works" ref={wrapperRef} className="showcase-wrapper flex flex-nowrap w-[400vw] h-screen bg-bg overflow-hidden relative border-y border-surface z-10">
      <div className="absolute top-12 left-12 z-50 pointer-events-none">
         <h3 className="font-sans text-[10px] uppercase tracking-[0.3em] opacity-50 text-ink bg-bg/50 px-4 py-2 rounded-full backdrop-blur-sm mix-blend-difference">
            [ 02 — Selected Works ]
         </h3>
      </div>
      
      {projects.map((project, i) => (
        <div key={i} className="project-panel w-screen h-full flex items-center justify-center p-6 md:p-12 lg:p-24 relative shrink-0">
            {/* Large background number */}
            <div className="absolute right-[5%] top-[10%] text-[40vh] font-sans font-black text-white/[0.02] pointer-events-none leading-none select-none z-0 mix-blend-difference">
              0{i + 1}
            </div>
            
            {/* Project Card Container */}
            <a href="#" className={`project-card hover-target project-card-hover w-full max-w-6xl h-[60vh] md:h-[70vh] rounded-[2rem] flex flex-col justify-between group shadow-diffuse hover:shadow-accent-hover transition-shadow duration-700 relative overflow-hidden z-10 border border-white/10 bg-bg`}>
              
              {/* Dynamic Image Background for Reveal */}
              <div 
                 className="project-bg absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity group-hover:mix-blend-normal group-hover:opacity-60 transition-all duration-1000 grayscale group-hover:grayscale-0"
                 style={{ backgroundImage: `url('${project.img}')` }}
              ></div>

              <div className="absolute inset-0 bg-gradient-to-b from-bg/80 via-transparent to-bg opacity-100 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none"></div>

              <div className="project-md relative z-10 flex justify-between items-start p-8 md:p-16 w-full mix-blend-difference">
                  <div className="font-sans text-xs md:text-sm flex gap-4 uppercase tracking-[0.2em] text-white font-bold">
                    <span>{project.tag}</span>
                    <span className="hidden md:inline">/</span>
                    <span className="hidden md:inline">{project.year}</span>
                  </div>
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/30 bg-transparent flex items-center justify-center transition-all duration-500 text-white opacity-50 -rotate-45 shadow-lg group-hover:scale-110 group-hover:border-white">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                  </div>
              </div>

              <div className="relative z-10 overflow-hidden p-8 md:p-16 flex items-end mix-blend-difference">
                  <h2 className="project-title text-4xl md:text-6xl lg:text-[7rem] font-black font-sans uppercase tracking-tighter text-white transform leading-[0.85] flex flex-wrap perspective-[1000px]">
                    {wrapChars(project.title)}
                  </h2>
              </div>
            </a>
        </div>
      ))}
    </section>
  );
}
