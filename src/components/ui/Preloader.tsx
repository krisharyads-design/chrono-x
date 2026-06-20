'use client';

import React, { useEffect, useRef, useState } from 'react';

import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0); // 0: particles, 1: gears, 2: logo, 3: silhouette, 4: ready
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);

  // 1. Simulating loading stages
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, 35); // takes ~3.5 seconds

    return () => clearInterval(timer);
  }, []);

  // Keep progressRef in sync with progress state
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    if (progress < 25) setStep(0);
    else if (progress < 50) setStep(1);
    else if (progress < 75) setStep(2);
    else if (progress < 95) setStep(3);
    else setStep(4);
  }, [progress]);

  // Trigger completion callback
  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        onComplete();
      }, 800); // short delay for visual completion
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  // 2. Canvas Gold Particles Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle class
    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      alpha: number;
      angle: number;
      spin: number;

      constructor() {
        this.x = width / 2;
        this.y = height / 2;
        this.size = Math.random() * 2.5 + 0.5;
        // Radial explosion speed
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2 + 0.5;
        this.speedX = Math.cos(angle) * speed;
        this.speedY = Math.sin(angle) * speed;
        this.color = '#D4AF37';
        this.alpha = 0;
        this.angle = Math.random() * Math.PI;
        this.spin = (Math.random() - 0.5) * 0.02;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.angle += this.spin;
        // Gravity inward drag
        this.speedX *= 0.98;
        this.speedY *= 0.98;

        if (this.alpha < 0.7) {
          this.alpha += 0.02;
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.save();
        context.globalAlpha = this.alpha;
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fillStyle = this.color;
        context.shadowBlur = 10;
        context.shadowColor = '#D4AF37';
        context.fill();
        context.restore();
      }
    }

    const particlesArray: Particle[] = [];

    // Animation Loop
    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)'; // trails effect
      ctx.fillRect(0, 0, width, height);

      // Spawn particles
      if (particlesArray.length < 180 && progressRef.current < 85) {
        particlesArray.push(new Particle());
      }

      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw(ctx);

        // Remove dead particles
        if (
          particlesArray[i].x < 0 ||
          particlesArray[i].x > width ||
          particlesArray[i].y < 0 ||
          particlesArray[i].y > height
        ) {
          particlesArray.splice(i, 1);
          i--;
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      className="fixed inset-0 w-full h-full z-50 bg-black flex flex-col items-center justify-center select-none overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.0, ease: [0.76, 0, 0.24, 1] } }}
    >
      {/* Background Canvas Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Center Interactive Stage */}
      <div className="relative flex flex-col items-center justify-center z-10 w-full max-w-lg h-[400px]">
        
        {/* Stage 1: Gears Assembling */}
        <AnimatePresence>
          {step >= 1 && step < 4 && (
            <motion.div
              className="absolute flex items-center justify-center w-full h-full pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Rotating Gear 1 (Center-Left) */}
              <motion.svg
                width="140"
                height="140"
                viewBox="0 0 100 100"
                className="absolute"
                style={{
                  color: '#D4AF37',
                  left: step >= 2 ? 'calc(50% - 95px)' : '10%',
                  top: step >= 2 ? 'calc(50% - 90px)' : '15%',
                  transition: 'left 1.2s ease-in-out, top 1.2s ease-in-out'
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              >
                <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M50,10 L50,20 M50,80 L50,90 M10,50 L20,50 M80,50 L90,50 M21,21 L28,28 M72,72 L79,79 M21,79 L28,72 M72,21 L79,28" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
              </motion.svg>

              {/* Rotating Gear 2 (Center-Right) */}
              <motion.svg
                width="180"
                height="180"
                viewBox="0 0 100 100"
                className="absolute"
                style={{
                  color: '#989A9C',
                  right: step >= 2 ? 'calc(50% - 105px)' : '8%',
                  bottom: step >= 2 ? 'calc(50% - 100px)' : '12%',
                  transition: 'right 1.2s ease-in-out, bottom 1.2s ease-in-out'
                }}
                animate={{ rotate: -360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              >
                <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M50,5 L50,15 M50,85 L50,95 M50,5 L50,95 M5,50 L95,50 M18,18 L82,82 M18,82 L82,18" stroke="currentColor" strokeWidth="3" />
                {/* Teeth outer rings */}
                <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="6" strokeDasharray="4 6" />
                <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" strokeWidth="2" />
              </motion.svg>

              {/* Rotating Gear 3 (Behind Center) */}
              <motion.svg
                width="90"
                height="90"
                viewBox="0 0 100 100"
                className="absolute"
                style={{
                  color: '#CD7F32',
                  top: step >= 2 ? 'calc(50% - 10px)' : '42%',
                  right: step >= 2 ? 'calc(50% - 35px)' : '35%',
                  transition: 'top 1.2s ease-in-out, right 1.2s ease-in-out'
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              >
                <circle cx="50" cy="50" r="22" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="50" cy="50" r="22" fill="none" stroke="currentColor" strokeWidth="5" strokeDasharray="3 4" />
                <circle cx="50" cy="50" r="6" fill="currentColor" />
              </motion.svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stage 2: Watch Silhouette Outline Drawing */}
        <AnimatePresence>
          {step === 3 && (
            <motion.div
              className="absolute w-[200px] h-[340px] flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 0.4, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <svg width="100%" height="100%" viewBox="0 0 120 200" fill="none" stroke="#D4AF37">
                {/* Watch face outer circle */}
                <motion.circle
                  cx="60"
                  cy="100"
                  r="35"
                  strokeWidth="0.8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                />
                {/* Watch strap outline */}
                <motion.path
                  d="M40,65 L40,15 L80,15 L80,65 M40,135 L40,185 L80,185 L80,135"
                  strokeWidth="0.8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.2 }}
                />
                {/* Watch crown */}
                <motion.rect
                  x="95"
                  y="94"
                  width="5"
                  height="12"
                  rx="1"
                  strokeWidth="0.8"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.0, delay: 0.6 }}
                />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stage 3: Luxury Logo Fades In */}
        <AnimatePresence>
          {step >= 2 && (
            <motion.div
              className="flex flex-col items-center justify-center absolute"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                className="text-4xl md:text-5xl font-syne tracking-[0.4em] font-extrabold text-gold text-center relative"
                initial={{ letterSpacing: '0.1em' }}
                animate={{ letterSpacing: '0.35em' }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              >
                CHRONO X
                {/* Gold shine reflect effect overlay */}
                <span className="absolute left-0 top-0 w-full h-full text-white mix-blend-overlay opacity-30 select-none pointer-events-none">
                  CHRONO X
                </span>
              </motion.h1>
              <motion.span
                className="text-[9px] md:text-[10px] tracking-[0.8em] text-titanium mt-4 font-outfit uppercase font-light text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 0.6, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Precision Redefined
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Loading Progress Bar at bottom */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-48 flex flex-col items-center">
        <div className="w-full h-[1px] bg-neutral-900 overflow-hidden relative">
          <motion.div
            className="absolute left-0 top-0 h-full bg-gold"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-[10px] font-outfit font-light text-titanium tracking-widest mt-3">
          {progress}%
        </div>
      </div>
    </motion.div>
  );
}
