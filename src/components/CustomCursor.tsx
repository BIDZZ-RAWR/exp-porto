import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const [hoverText, setHoverText] = useState('');
  const [cursorMode, setCursorMode] = useState<'default' | 'hover' | 'project'>('default');

  useEffect(() => {
    // Hide default cursor
    document.body.style.cursor = 'none';

    // Set up GSAP quick setters for performance
    const xCursorSet = gsap.quickSetter(cursorRef.current, "x", "px");
    const yCursorSet = gsap.quickSetter(cursorRef.current, "y", "px");
    const xFollowerSet = gsap.quickSetter(followerRef.current, "x", "px");
    const yFollowerSet = gsap.quickSetter(followerRef.current, "y", "px");

    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let follower = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      xCursorSet(mouse.x);
      yCursorSet(mouse.y);
    };

    // Smooth follower loop
    const tick = () => {
      // Lerp custom cursor follower
      follower.x += (mouse.x - follower.x) * 0.15;
      follower.y += (mouse.y - follower.y) * 0.15;
      xFollowerSet(follower.x);
      yFollowerSet(follower.y);
      requestAnimationFrame(tick);
    };
    
    const rafId = requestAnimationFrame(tick);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      const projectCard = target.closest('.project-card-hover');
      if (projectCard) {
        setCursorMode('project');
        setHoverText('VIEW');
        return;
      }

      const isClickable = 
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('hover-target');

      if (isClickable) {
        setCursorMode('hover');
        setHoverText('');
      } else {
        setCursorMode('default');
        setHoverText('');
      }
    };

    const handleMouseDown = () => {
      gsap.to(followerRef.current, { scale: 0.5, duration: 0.2 });
    };

    const handleMouseUp = () => {
      gsap.to(followerRef.current, { scale: cursorMode === 'project' ? 3 : cursorMode === 'hover' ? 1.5 : 1, duration: 0.4, ease: "back.out(1.5)" });
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(rafId);
      document.body.style.cursor = 'auto';
    };
  }, [cursorMode]);

  useEffect(() => {
    // Animate Follower Mode Changes
    if (!followerRef.current) return;
    
    // Default mode
    let targetSize = 48; // w-12 h-12 = 48px
    let targetBorder = '1px solid var(--color-accent)';
    let targetBg = 'transparent';
    let targetMixBlend = 'difference';
    let targetScale = 1;
    let targetOpacity = 0.5;

    if (cursorMode === 'hover') {
      targetScale = 1.5;
      targetOpacity = 0.8;
    } else if (cursorMode === 'project') {
      targetScale = 3;
      targetBg = 'var(--color-accent)';
      targetBorder = 'none';
      targetMixBlend = 'normal';
      targetOpacity = 1;
    }

    gsap.to(followerRef.current, {
      scale: targetScale,
      border: targetBorder,
      backgroundColor: targetBg,
      opacity: targetOpacity,
      duration: 0.4,
      ease: 'expo.out'
    });

  }, [cursorMode]);


  return (
    <>
      {/* Exact Dot */}
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-accent rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{ transform: 'translate(-50%, -50%)' }}
      />
      {/* Trailing Ring / Project Blob */}
      <div 
        ref={followerRef}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full pointer-events-none z-[9998]"
        style={{ 
          width: '48px', 
          height: '48px',
          transform: 'translate(-50%, -50%)',
          border: '1px solid var(--color-accent)',
          mixBlendMode: cursorMode === 'project' ? 'normal' : 'difference',
          transformOrigin: 'center center'
        }}
      >
        <span className={`text-[#0a0a0a] font-sans font-bold text-[4px] opacity-0 transition-opacity duration-300 ${cursorMode === 'project' ? 'opacity-100' : ''}`} style={{ transform: 'scale(0.33)' }}>
          {hoverText}
        </span>
      </div>
    </>
  );
}
