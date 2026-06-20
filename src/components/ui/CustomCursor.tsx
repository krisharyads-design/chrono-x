'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Mouse coordinates
    const mouse = { x: 0, y: 0 };
    // Current positions of the divs
    const dotPos = { x: 0, y: 0 };
    const ringPos = { x: 0, y: 0 };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      setIsVisible(true); // Always set to true once active
    };

    const onMouseDown = () => setClicked(true);
    const onMouseUp = () => setClicked(false);
    const onMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.body.addEventListener('mouseleave', onMouseLeave);

    // Setup hover listeners for interactive elements
    const updateHoverListeners = () => {
      const interactives = document.querySelectorAll('a, button, select, input, textarea, [role="button"], .group');
      
      const onMouseEnter = () => setHovered(true);
      const onMouseLeaveInteractive = () => setHovered(false);

      interactives.forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnter);
        el.addEventListener('mouseleave', onMouseLeaveInteractive);
      });

      return () => {
        interactives.forEach((el) => {
          el.removeEventListener('mouseenter', onMouseEnter);
          el.removeEventListener('mouseleave', onMouseLeaveInteractive);
        });
      };
    };

    const cleanupHover = updateHoverListeners();

    // Core Animation loop (Smooth Interpolation)
    let animationFrameId: number;
    
    const render = () => {
      dotPos.x = mouse.x;
      dotPos.y = mouse.y;
      
      // Ring follows with smooth delay (lerp)
      ringPos.x += (mouse.x - ringPos.x) * 0.15;
      ringPos.y += (mouse.y - ringPos.y) * 0.15;

      dot.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.body.removeEventListener('mouseleave', onMouseLeave);
      cleanupHover();
      cancelAnimationFrame(animationFrameId);
    };
  }, []); // Run once on mount (empty dependency array keeps listeners stable)

  return (
    // Render in DOM but toggle visibility using Tailwind opacity to prevent refs being null on mount
    <div className={`hidden md:block fixed inset-0 pointer-events-none z-50 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      {/* 1. Precise Center Gold Dot */}
      <div
        ref={dotRef}
        className="w-1.5 h-1.5 bg-gold rounded-full fixed -left-[3px] -top-[3px] pointer-events-none"
        style={{
          boxShadow: '0 0 10px #D4AF37',
          scale: clicked ? 0.7 : hovered ? 0.0 : 1,
        }}
      />
      {/* 2. Outer Smooth Tracking Ring */}
      <div
        ref={ringRef}
        className="w-8 h-8 rounded-full border fixed -left-4 -top-4 pointer-events-none"
        style={{
          opacity: 0.85,
          scale: clicked ? 0.8 : hovered ? 1.7 : 1,
          backgroundColor: hovered ? 'rgba(212, 175, 55, 0.08)' : 'transparent',
          boxShadow: hovered ? '0 0 15px rgba(212, 175, 55, 0.2)' : 'none',
          borderColor: hovered ? '#D4AF37' : 'rgba(255, 255, 255, 0.7)',
        }}
      />
    </div>
  );
}
