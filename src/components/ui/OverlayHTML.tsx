'use client';

import React from 'react';
import { ArrowRight, Shield, Award, Droplet } from 'lucide-react';
import { scrollStore } from '../3d/ScrollStore';
import Image from 'next/image';

interface OverlayHTMLProps {
  onOpenCheckout: (watchName: string, price: number) => void;
  configuratorState: { materialPreset: string; strapStyle: 'metal' | 'sport' | 'leather'; dialColor: string };
  setConfiguratorState: React.Dispatch<React.SetStateAction<{
    materialPreset: string;
    strapStyle: 'metal' | 'sport' | 'leather';
    dialColor: string;
  }>>;
}

export default function OverlayHTML({
  onOpenCheckout,
  configuratorState,
  setConfiguratorState
}: OverlayHTMLProps) {
  
  const handleConfiguratorChange = (key: 'materialPreset' | 'strapStyle' | 'dialColor', value: string) => {
    setConfiguratorState(prev => {
      const updated = { ...prev, [key]: value };
      // Sync with scrollStore
      scrollStore.configurator = updated as {
        materialPreset: string;
        strapStyle: 'metal' | 'sport' | 'leather';
        dialColor: string;
      };
      return updated;
    });
  };

  // Smooth scroll helper
  const scrollToSection = (index: number) => {
    const el = document.getElementById(`sec-${index}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full z-20 pointer-events-none select-none">
      
      {/* --- GLOBAL LUXURY HEADER --- */}
      <header className="fixed top-0 left-0 w-full px-8 md:px-16 lg:px-24 py-8 flex justify-between items-center z-40 pointer-events-auto">
        <div 
          onClick={() => scrollToSection(1)} 
          className="font-syne text-xl font-extrabold tracking-[0.3em] text-gold cursor-pointer select-none"
        >
          CHRONO X
        </div>
        
        {/* Navigation bar with flex gap spacing to prevent text clumping */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-[11px] tracking-[0.25em] text-titanium uppercase font-light">
          <button onClick={() => scrollToSection(2)} className="hover:text-gold transition-colors cursor-pointer">Design</button>
          <button onClick={() => scrollToSection(3)} className="hover:text-gold transition-colors cursor-pointer">Calibre</button>
          <button onClick={() => scrollToSection(5)} className="hover:text-gold transition-colors cursor-pointer">Materials</button>
          <button onClick={() => scrollToSection(8)} className="hover:text-gold transition-colors cursor-pointer">Collection</button>
          <button onClick={() => scrollToSection(10)} className="hover:text-gold transition-colors cursor-pointer">Customizer</button>
        </nav>
        
        <button 
          onClick={() => onOpenCheckout("Chrono X Platinum", 349999)}
          className="luxury-glass px-5 py-2 text-[10px] tracking-[0.2em] uppercase font-bold text-white hover:bg-gold hover:text-black border border-white/10 hover:border-gold transition-all duration-300 rounded-none cursor-pointer"
        >
          Buy Now
        </button>
      </header>

      {/* --- SECTION 1: HERO EXPERIENCE --- */}
      <section 
        id="sec-1"
        className="w-full h-screen flex flex-col justify-center px-6 md:px-12 py-24 relative"
      >
        <div className="w-full grid grid-cols-1 md:grid-cols-12 items-center gap-8">
          <div className="md:col-start-2 md:col-span-4 col-span-12 flex flex-col justify-center text-left pointer-events-auto">
            <span className="text-[10px] tracking-[0.4em] text-gold font-bold uppercase mb-4 block">Chrono X / Flagship</span>
            <h1 className="font-syne text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-wide uppercase text-white mb-6 leading-none">
              Luxury <br/> Perfected
            </h1>
            <p className="text-sm text-titanium/80 leading-relaxed font-light mb-8 tracking-wide font-outfit">
              Behold the Chrono X. A masterclass in luxury horology, engineering, and raw material elegance. Floating in deep silence, crafted in grade-5 titanium and 18K solid yellow gold.
            </p>
            <div>
              <button 
                onClick={() => scrollToSection(10)}
                className="flex items-center space-x-3 group px-6 py-3 bg-gold text-black text-[9px] tracking-widest font-bold uppercase hover:bg-white hover:text-black transition-all cursor-pointer rounded-none border border-gold hover:border-white"
              >
                <span>Customize Build</span>
                <ArrowRight size={12} className="group-hover:translate-x-2 transition-transform duration-300" />
              </button>
            </div>
          </div>
          <div className="md:col-span-7 col-span-12 pointer-events-none" />
        </div>
      </section>

      {/* --- SECTION 2: THE REVEAL --- */}
      <section 
        id="sec-2"
        className="w-full h-screen flex flex-col justify-center px-6 md:px-12 py-24 relative"
      >
        <div className="w-full grid grid-cols-1 md:grid-cols-12 items-center gap-8">
          <div className="md:col-start-2 md:col-span-4 col-span-12 flex flex-col justify-center text-left pointer-events-auto">
            <span className="text-[10px] tracking-[0.3em] text-gold font-bold uppercase mb-4 block">01 / The Silhouette</span>
            <h2 className="font-syne text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-wide uppercase text-white mb-6 leading-tight">
              Sculpted <br/> In Darkness
            </h2>
            <p className="text-sm text-titanium/80 leading-relaxed font-light font-outfit tracking-wide">
              Carved out of grade-5 aerospace titanium and detailed with premium polished bevels. The casing is mathematically contoured to rest perfectly on the wrist, combining rugged performance with unmatched elegance.
            </p>
          </div>
          <div className="md:col-span-7 col-span-12 pointer-events-none" />
        </div>
      </section>

      {/* --- SECTION 3: EXPLODED VIEW --- */}
      <section 
        id="sec-3"
        className="w-full h-screen flex flex-col justify-center px-6 md:px-12 py-24 relative"
      >
        <div className="w-full grid grid-cols-1 md:grid-cols-12 items-center gap-8">
          <div className="md:col-start-2 md:col-span-4 col-span-12 flex flex-col justify-center text-left pointer-events-auto">
            <span className="text-[10px] tracking-[0.3em] text-gold font-bold uppercase mb-4 block">02 / Architecture</span>
            <h2 className="font-syne text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-wide uppercase text-white mb-6 leading-tight">
              Exploded <br/> Calibre
            </h2>
            <p className="text-sm text-titanium/80 leading-relaxed font-light mb-8 tracking-wide font-outfit">
              Every layer is built with meticulous precision. From the high-transmission Sapphire Crystal glass down to the automatic winding rotor, the Chrono X disassembles in space to reveal its internal clockwork soul.
            </p>
            <div className="flex flex-wrap gap-4 text-[9px] tracking-widest text-titanium uppercase font-semibold">
              <span className="border-r border-white/10 pr-4">Sapphire Glass</span>
              <span className="border-r border-white/10 pr-4">Swiss Gears</span>
              <span>Rotor Calibre</span>
            </div>
          </div>
          <div className="md:col-span-7 col-span-12 pointer-events-none" />
        </div>
      </section>

      {/* --- SECTION 4: PRECISION ENGINEERING --- */}
      <section 
        id="sec-4"
        className="w-full h-screen flex flex-col justify-center px-6 md:px-12 py-24 relative"
      >
        <div className="w-full grid grid-cols-1 md:grid-cols-12 items-center gap-8">
          <div className="md:col-start-2 md:col-span-4 col-span-12 flex flex-col justify-center text-left pointer-events-auto">
            <span className="text-[10px] tracking-[0.3em] text-gold font-bold uppercase mb-4 block">03 / Engineering</span>
            <h2 className="font-syne text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-wide uppercase text-white mb-6 leading-tight">
              Precision <br/> Automatic
            </h2>
            <p className="text-sm text-titanium/80 leading-relaxed font-light mb-6 tracking-wide font-outfit">
              Beating at 28,800 vibrations per hour, the internal Swiss movement is driven by 24 synthetic rubies that decrease kinetic friction, offering a sweeping seconds hand that moves continuously without tick.
            </p>
            <div className="luxury-glass p-6 border border-white/5 inline-flex flex-col rounded-none max-w-[240px]">
              <span className="text-2xl font-syne text-gold font-bold tracking-wider">28,800 VPH</span>
              <span className="text-[9px] tracking-[0.2em] text-titanium uppercase mt-1">High-frequency sweep</span>
            </div>
          </div>
          <div className="md:col-span-7 col-span-12 pointer-events-none" />
        </div>
      </section>

      {/* --- SECTION 5: MATERIAL EXPERIENCE --- */}
      <section 
        id="sec-5"
        className="w-full h-screen flex flex-col justify-center px-6 md:px-12 py-24 relative"
      >
        <div className="w-full grid grid-cols-1 md:grid-cols-12 items-center gap-8">
          <div className="md:col-start-2 md:col-span-4 col-span-12 flex flex-col justify-center text-left pointer-events-auto">
            <span className="text-[10px] tracking-[0.3em] text-gold font-bold uppercase mb-4 block">04 / Textures</span>
            <h2 className="font-syne text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-wide uppercase text-white mb-6 leading-tight">
              Materiality
            </h2>
            <p className="text-sm text-titanium/80 leading-relaxed font-light mb-8 tracking-wide font-outfit">
              Feel the weight of absolute luxury. Chrono X combines aerospace titanium, woven carbon fiber, and 18K solid yellow gold, giving every configuration an entirely unique physical weight and visual reflection.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Titanium', 'Gold', 'Midnight', 'Platinum'].map((mat) => (
                <button
                  key={mat}
                  onClick={() => handleConfiguratorChange('materialPreset', mat)}
                  className={`px-4 py-2 text-[9px] tracking-[0.15em] uppercase font-bold transition-all duration-300 border cursor-pointer rounded-none ${
                    configuratorState.materialPreset === mat 
                      ? 'bg-gold text-black border-gold' 
                      : 'bg-black/40 text-white border-white/10 hover:border-white/30'
                  }`}
                >
                  {mat}
                </button>
              ))}
            </div>
          </div>
          <div className="md:col-span-7 col-span-12 pointer-events-none" />
        </div>
      </section>

      {/* --- SECTION 6: WATCH IN MOTION (TUNNEL) --- */}
      <section 
        id="sec-6"
        className="w-full h-screen flex items-center justify-center text-center px-6 md:px-16 py-24 relative"
      >
        <div className="max-w-2xl pointer-events-auto">
          <span className="text-[10px] tracking-[0.4em] text-gold font-bold uppercase mb-4 block">05 / The Calibre</span>
          <h2 className="font-syne text-5xl md:text-7xl font-extrabold tracking-widest uppercase text-white mb-6 leading-none">
            Journey Within
          </h2>
          <p className="text-sm text-titanium/80 leading-relaxed font-light tracking-wide max-w-lg mx-auto font-outfit">
            Diving deep through the gear train. Witness thousands of mechanical micro-teeth engaging in a continuous kinetic dance, powering the passage of time.
          </p>
        </div>
      </section>

      {/* --- SECTION 7: FLOATING FEATURES --- */}
      <section 
        id="sec-7"
        className="w-full min-h-screen flex flex-col justify-center items-center px-8 md:px-16 lg:px-24 py-24 relative"
      >
        <div className="max-w-2xl text-center mb-12">
          <span className="text-[10px] tracking-[0.3em] text-gold font-bold uppercase mb-4 block">06 / Features</span>
          <h2 className="font-syne text-4xl md:text-6xl font-extrabold tracking-wide uppercase text-white leading-tight">
            Swiss Pedigree
          </h2>
        </div>

        {/* 3D Glassmorphic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full px-6 pointer-events-auto">
          
          <div className="luxury-glass p-8 border border-white/5 hover:border-gold/20 transition-all duration-500 flex flex-col items-center text-center rounded-none">
            <Shield className="text-gold mb-6" size={32} />
            <h3 className="font-syne text-md tracking-[0.15em] uppercase text-white mb-3">5 Year Warranty</h3>
            <p className="text-xs text-titanium/70 font-light leading-relaxed font-outfit">
              Every Chrono X includes an international five-year warranty, backed by official certified Swiss chronometer centers.
            </p>
          </div>

          <div className="luxury-glass-gold p-8 border border-gold/15 hover:border-gold/30 transition-all duration-500 flex flex-col items-center text-center rounded-none">
            <Award className="text-gold mb-6" size={32} />
            <h3 className="font-syne text-md tracking-[0.15em] uppercase text-gold mb-3">COSC Certified</h3>
            <p className="text-xs text-titanium/70 font-light leading-relaxed font-outfit">
              Tested under extreme pressures and temperatures to guarantee accuracy within +2/-2 seconds per day.
            </p>
          </div>

          <div className="luxury-glass p-8 border border-white/5 hover:border-gold/20 transition-all duration-500 flex flex-col items-center text-center rounded-none">
            <Droplet className="text-gold mb-6" size={32} />
            <h3 className="font-syne text-md tracking-[0.15em] uppercase text-white mb-3">300m Waterproof</h3>
            <p className="text-xs text-titanium/70 font-light leading-relaxed font-outfit">
              Equipped with a screw-down crown and helium escape valve for deep-sea underwater dive protection.
            </p>
          </div>

        </div>
      </section>

      {/* --- SECTION 8: THE COLLECTION --- */}
      <section 
        id="sec-8"
        className="w-full min-h-screen flex flex-col justify-center items-center px-8 md:px-16 lg:px-24 py-24 relative"
      >
        <div className="max-w-2xl text-center mb-12">
          <span className="text-[10px] tracking-[0.3em] text-gold font-bold uppercase mb-4 block">07 / Gallery</span>
          <h2 className="font-syne text-4xl md:text-6xl font-extrabold tracking-wide uppercase text-white leading-none">
            The Selection
          </h2>
        </div>

        {/* 4 Interactive Collection Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl pointer-events-auto">
          
          <div 
            onClick={() => onOpenCheckout("Chrono X Titanium", 199999)}
            className="luxury-glass p-5 text-center border border-white/5 hover:border-gold/30 transition-all duration-500 group cursor-pointer hover:scale-[1.03] hover:-translate-y-1 rounded-none"
          >
            <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-none bg-black/40">
              <Image
                src="/watches/titanium.png"
                alt="Chrono X Titanium Watch"
                fill
                className="object-contain group-hover:scale-110 transition-transform duration-700 p-2"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
            <span className="text-[9px] tracking-widest text-titanium block mb-2 font-outfit">AEROSPACE GRADE</span>
            <h4 className="font-syne text-sm font-bold tracking-wider text-white group-hover:text-gold transition-colors">TITANIUM</h4>
            <div className="w-6 h-[1px] bg-white/10 mx-auto my-3 group-hover:bg-gold transition-colors" />
            <span className="font-outfit text-sm font-light text-titanium/70">₹1,99,999</span>
          </div>

          <div 
            onClick={() => onOpenCheckout("Chrono X Gold", 249999)}
            className="luxury-glass-gold p-5 text-center border border-gold/10 hover:border-gold/40 transition-all duration-500 group cursor-pointer hover:scale-[1.03] hover:-translate-y-1 rounded-none"
          >
            <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-none bg-black/40">
              <Image
                src="/watches/gold.png"
                alt="Chrono X Gold Watch"
                fill
                className="object-contain group-hover:scale-110 transition-transform duration-700 p-2"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
            <span className="text-[9px] tracking-widest text-gold block mb-2 font-outfit">18K SOLID GOLD</span>
            <h4 className="font-syne text-sm font-bold tracking-wider text-white group-hover:text-gold transition-colors">CHRONO GOLD</h4>
            <div className="w-6 h-[1px] bg-white/10 mx-auto my-3 group-hover:bg-gold transition-colors" />
            <span className="font-outfit text-sm font-light text-titanium/70">₹2,49,999</span>
          </div>

          <div 
            onClick={() => onOpenCheckout("Chrono X Midnight", 279999)}
            className="luxury-glass p-5 text-center border border-white/5 hover:border-gold/30 transition-all duration-500 group cursor-pointer hover:scale-[1.03] hover:-translate-y-1 rounded-none"
          >
            <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-none bg-black/40">
              <Image
                src="/watches/midnight.png"
                alt="Chrono X Midnight Watch"
                fill
                className="object-contain group-hover:scale-110 transition-transform duration-700 p-2"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
            <span className="text-[9px] tracking-widest text-titanium block mb-2 font-outfit">CARBON COATED</span>
            <h4 className="font-syne text-sm font-bold tracking-wider text-white group-hover:text-gold transition-colors">MIDNIGHT</h4>
            <div className="w-6 h-[1px] bg-white/10 mx-auto my-3 group-hover:bg-gold transition-colors" />
            <span className="font-outfit text-sm font-light text-titanium/70">₹2,79,999</span>
          </div>

          <div 
            onClick={() => onOpenCheckout("Chrono X Platinum", 349999)}
            className="luxury-glass p-5 text-center border border-white/5 hover:border-gold/30 transition-all duration-500 group cursor-pointer hover:scale-[1.03] hover:-translate-y-1 rounded-none"
          >
            <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-none bg-black/40">
              <Image
                src="/watches/platinum.png"
                alt="Chrono X Platinum Watch"
                fill
                className="object-contain group-hover:scale-110 transition-transform duration-700 p-2"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
            <span className="text-[9px] tracking-widest text-titanium block mb-2 font-outfit">LIMITED EDITION</span>
            <h4 className="font-syne text-sm font-bold tracking-wider text-white group-hover:text-gold transition-colors">PLATINUM</h4>
            <div className="w-6 h-[1px] bg-white/10 mx-auto my-3 group-hover:bg-gold transition-colors" />
            <span className="font-outfit text-sm font-light text-titanium/70">₹3,49,999</span>
          </div>

        </div>
      </section>

      {/* --- SECTION 9: THE VAULT --- */}
      <section 
        id="sec-9"
        className="w-full h-screen flex flex-col justify-center px-6 md:px-12 py-24 relative"
      >
        <div className="w-full grid grid-cols-1 md:grid-cols-12 items-center gap-8">
          <div className="md:col-start-2 md:col-span-4 col-span-12 flex flex-col justify-center text-left pointer-events-auto">
            <span className="text-[10px] tracking-[0.3em] text-gold font-bold uppercase mb-4 block">08 / Reveal</span>
            <h2 className="font-syne text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-wide uppercase text-white mb-6 leading-tight">
              The Platinum <br/> Vault
            </h2>
            <p className="text-sm text-titanium/80 leading-relaxed font-light mb-6 tracking-wide font-outfit">
              Scroll to open the safety mechanisms. Encased in a massive high-security mechanical vault door, the flagship Chrono X Platinum emerges amidst swirling golden dust.
            </p>
          </div>
          <div className="md:col-span-7 col-span-12 pointer-events-none" />
        </div>
      </section>

      {/* --- SECTION 10: CUSTOMIZE / CONFIGURATOR --- */}
      <section 
        id="sec-10"
        className="w-full h-screen flex flex-col justify-center px-6 md:px-12 py-24 relative"
      >
        <div className="w-full grid grid-cols-1 md:grid-cols-12 items-center gap-8">
          <div className="md:col-start-2 md:col-span-4 col-span-12 flex flex-col justify-center pointer-events-auto">
            <div className="w-full luxury-glass p-8 border border-white/5 rounded-none text-left">
              <span className="text-[10px] tracking-[0.3em] text-gold font-bold uppercase mb-4 block">09 / Configurator</span>
              <h2 className="font-syne text-2xl font-bold tracking-wider uppercase text-white mb-6">
                Customize Watch
              </h2>

              <div className="space-y-6">
                
                {/* Case Material */}
                <div>
                  <label className="text-[10px] tracking-widest text-titanium uppercase block mb-3 font-semibold font-outfit">Case Material</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { id: 'Titanium', name: 'Titanium' },
                      { id: 'Gold', name: 'Gold' },
                      { id: 'Midnight', name: 'Midnight' },
                      { id: 'Platinum', name: 'Platinum' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleConfiguratorChange('materialPreset', item.id)}
                        className={`py-2 text-[8px] tracking-[0.1em] font-bold uppercase border cursor-pointer rounded-none ${
                          configuratorState.materialPreset === item.id 
                            ? 'border-gold text-gold bg-gold/5' 
                            : 'border-white/5 text-titanium hover:border-white/20'
                        }`}
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Strap Style */}
                <div>
                  <label className="text-[10px] tracking-widest text-titanium uppercase block mb-3 font-semibold font-outfit">Strap Option</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'metal', name: 'Link Chain' },
                      { id: 'sport', name: 'Sport Rubber' },
                      { id: 'leather', name: 'Brown Leather' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleConfiguratorChange('strapStyle', item.id as 'metal' | 'sport' | 'leather')}
                        className={`py-2 text-[8px] tracking-[0.1em] font-bold uppercase border cursor-pointer rounded-none ${
                          configuratorState.strapStyle === item.id 
                            ? 'border-gold text-gold bg-gold/5' 
                            : 'border-white/5 text-titanium hover:border-white/20'
                        }`}
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dial Colors */}
                <div>
                  <label className="text-[10px] tracking-widest text-titanium uppercase block mb-3 font-semibold font-outfit">Dial Face Color</label>
                  <div className="flex gap-3">
                    {[
                      { id: 'black', color: '#070708', name: 'Midnight Black' },
                      { id: 'silver', color: '#E5E4E2', name: 'Platinum Silver' },
                      { id: 'gold', color: '#D4AF37', name: '18K Gold' },
                      { id: 'blue', color: '#0B1A30', name: 'Deep Blue' },
                      { id: 'emerald', color: '#042211', name: 'Emerald Green' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleConfiguratorChange('dialColor', item.id)}
                        className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                          configuratorState.dialColor === item.id ? 'border-gold scale-110' : 'border-white/10 hover:border-white/30'
                        }`}
                        style={{ backgroundColor: item.color }}
                        title={item.name}
                      />
                    ))}
                  </div>
                </div>

              </div>

              <div className="mt-8 border-t border-white/5 pt-6 flex justify-between items-center">
                <div>
                  <span className="text-[9px] tracking-wider text-titanium uppercase block font-outfit">Estimated Price</span>
                  <span className="text-lg font-syne text-white font-semibold">
                    {configuratorState.materialPreset === 'Gold' && '₹2,49,999'}
                    {configuratorState.materialPreset === 'Titanium' && '₹1,99,999'}
                    {configuratorState.materialPreset === 'Midnight' && '₹2,79,999'}
                    {configuratorState.materialPreset === 'Platinum' && '₹3,49,999'}
                  </span>
                </div>
                <button
                  onClick={() => {
                    const name = `Chrono X ${configuratorState.materialPreset}`;
                    let price = 199999;
                    if (configuratorState.materialPreset === 'Gold') price = 249999;
                    if (configuratorState.materialPreset === 'Midnight') price = 279999;
                    if (configuratorState.materialPreset === 'Platinum') price = 349999;
                    onOpenCheckout(name, price);
                  }}
                  className="px-5 py-3 bg-gold text-black text-[9px] tracking-widest font-bold uppercase hover:bg-white hover:text-black transition-all cursor-pointer rounded-none border border-gold hover:border-white"
                >
                  Order Build
                </button>
              </div>
            </div>
          </div>
          <div className="md:col-span-7 col-span-12 pointer-events-none" />
        </div>
      </section>

      {/* --- SECTION 11: BUY EXPERIENCE --- */}
      <section 
        id="sec-11"
        className="w-full h-screen flex flex-col justify-center px-6 md:px-12 py-24 relative"
      >
        <div className="w-full grid grid-cols-1 md:grid-cols-12 items-center gap-8">
          <div className="md:col-start-2 md:col-span-4 col-span-12 flex flex-col justify-center text-left pointer-events-auto">
            <span className="text-[10px] tracking-[0.3em] text-gold font-bold uppercase mb-4 block">10 / The Flagship</span>
            <h2 className="font-syne text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-wide uppercase text-white mb-3">
              Chrono X Platinum
            </h2>
            <span className="text-xl font-syne text-gold font-bold tracking-wider block mb-6">₹3,49,999</span>
            
            <p className="text-sm text-titanium/80 leading-relaxed font-light mb-8 tracking-wide font-outfit">
              Our most premium masterpiece. Solid platinum case back, Swiss COSC-certified manual calibre, and a hand-stitched alligator leather strap. Limited to 50 individually numbered watches globally.
            </p>

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => onOpenCheckout("Chrono X Platinum (Limited)", 349999)}
                className="px-6 py-3.5 bg-white text-black text-[10px] tracking-widest font-bold uppercase hover:bg-gold hover:text-black transition-all cursor-pointer rounded-none"
              >
                Buy Now
              </button>
              <button 
                onClick={() => onOpenCheckout("Chrono X Platinum (Limited)", 349999)}
                className="px-6 py-3.5 border border-white/20 text-white text-[10px] tracking-widest font-bold uppercase hover:border-white transition-all cursor-pointer rounded-none"
              >
                Add To Cart
              </button>
            </div>
          </div>
          <div className="md:col-span-7 col-span-12 pointer-events-none" />
        </div>
      </section>
      
    </div>
  );
}
