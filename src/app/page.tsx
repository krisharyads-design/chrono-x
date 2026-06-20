'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Preloader from '@/components/ui/Preloader';
import SmoothScroll from '@/components/ui/SmoothScroll';
import OverlayHTML from '@/components/ui/OverlayHTML';
import CheckoutModal from '@/components/ui/CheckoutModal';
import CustomCursor from '@/components/ui/CustomCursor';
import { scrollStore } from '@/components/3d/ScrollStore';

// Disable SSR for WebGL Canvas to prevent server compile issues
const SceneCanvas = dynamic(() => import('@/components/3d/SceneCanvas'), {
  ssr: false,
});

export default function Home() {
  const [preloaderActive, setPreloaderActive] = useState(true);
  const [checkoutProduct, setCheckoutProduct] = useState<{ name: string; price: number } | null>(null);
  
  // Customizer watch states
  const [configuratorState, setConfiguratorState] = useState({
    materialPreset: 'Titanium',
    strapStyle: 'metal' as 'metal' | 'sport' | 'leather',
    dialColor: 'black',
  });

  // Handle opening checkout
  const handleOpenCheckout = (name: string, price: number) => {
    setCheckoutProduct({ name, price });
  };

  useEffect(() => {
    if (preloaderActive) {
      document.body.style.overflow = 'hidden';
      return;
    }

    document.body.style.overflow = 'unset';

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Mouse movement listener for 3D parallax effects
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse between -1 and +1
      scrollStore.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollStore.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // GSAP ScrollTrigger for 3D camera timeline
    const ctx = gsap.context(() => {
      // Pin overall timeline to scroll progress (0 to 11 sections)
      gsap.to(scrollStore, {
        progress: 11.0,
        ease: 'none',
        scrollTrigger: {
          trigger: '#scroll-container',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.1, // slight smoothing on scroll values
        }
      });

      // Animate HTML text elements on entry/exit without React re-render overhead
      for (let i = 1; i <= 11; i++) {
        const sectionId = `#sec-${i}`;
        
        gsap.fromTo(
          `${sectionId} h2, ${sectionId} p, ${sectionId} span, ${sectionId} button, ${sectionId} .luxury-glass, ${sectionId} .luxury-glass-gold`,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.0,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionId,
              start: 'top 70%',
              end: 'bottom 30%',
              toggleActions: 'play reverse play reverse',
            }
          }
        );
      }
    });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      ctx.revert();
    };
  }, [preloaderActive]);

  return (
    <>
      {/* Luxury Custom Cursor */}
      <CustomCursor />

      {/* Preloader panel */}
      {preloaderActive && (
        <Preloader onComplete={() => setPreloaderActive(false)} />
      )}

      {/* Main Experience Layout */}
      {!preloaderActive && (
        <SmoothScroll>
          {/* Scroll Container */}
          <div id="scroll-container" className="relative w-full bg-black">
            
            {/* R3F Canvas Layer (Fixed full screen background) */}
            <SceneCanvas configuratorState={configuratorState} />

            {/* DOM HTML Overlays Layer (Scrolls on top of WebGL) */}
            <OverlayHTML 
              onOpenCheckout={handleOpenCheckout}
              configuratorState={configuratorState}
              setConfiguratorState={setConfiguratorState}
            />

          </div>
        </SmoothScroll>
      )}

      {/* Premium Checkout Modal */}
      <CheckoutModal
        isOpen={checkoutProduct !== null}
        onClose={() => setCheckoutProduct(null)}
        product={checkoutProduct}
      />
    </>
  );
}
