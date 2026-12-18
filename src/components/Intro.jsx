"use client";

import React, { useState, useEffect } from "react";

export default function Intro({ onComplete }) {
  const [stage, setStage] = useState("building"); // building -> reveal -> complete

  // Official Brand Palette
  const colors = {
    blackish: "#041a14",      // Deeper architectural dark base
    brightOrange: "#F2A71D", // High-energy orange
    darkOrange: "#D64B27",   // Red-Orange branding accent
  };

  useEffect(() => {
    const revealTimer = setTimeout(() => setStage("reveal"), 2100);
    const completeTimer = setTimeout(() => onComplete?.(), 3600);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden font-sans" style={{ backgroundColor: colors.blackish }}>
      
      {/* ARCHITECTURAL FRAMEWORK (Subtle Orange Lines) */}
      <div 
        className={`absolute inset-10 border transition-all duration-1000 ${stage === 'reveal' ? 'scale-150 opacity-0' : 'scale-100 opacity-100'}`} 
        style={{ borderColor: `${colors.brightOrange}10` }}
      />

      {/* BRAND LOGO */}
      <div className="relative h-full w-full flex flex-col items-center justify-center">
        
        <div className={`flex flex-col items-center transition-all duration-1000 ${stage === 'reveal' ? 'scale-105 opacity-0' : 'scale-100 opacity-100'}`}>
          
          {/* LOGO ELEMENT */}
          <div className="transition-opacity duration-500">
             <img 
                src="/subham-preloader-logo.webp"
                alt="Subham, A Unit of Lohia Group"
                width={730}
                height={720}
                className="w-[min(24vw,95px)] md:w-[110px] max-h-[16vh] object-contain"
                fetchPriority="high"
             />
          </div>

          {/* Vertical Separator */}
          <div 
            className="w-px h-6 my-4 md:h-8 md:my-5"
            style={{ backgroundColor: colors.brightOrange }}
          />

          {/* Main project logo */}
          <img
            src="/Logo.webp"
            alt="Subham Kishori Heights"
            className="w-[min(62vw,240px)] md:w-[280px] max-h-[20vh] object-contain invert hue-rotate-180"
            fetchPriority="high"
          />
        </div>

        {/* DATA-DRIVEN FOOTNOTE */}
        <div className={`absolute bottom-8 md:bottom-20 flex flex-col items-center transition-opacity duration-700 ${stage === 'reveal' ? 'opacity-0' : 'opacity-100'}`}>
           <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-white/30 mb-2">
             10+ Years of Expertise
           </p>
           <div className="flex items-center gap-4">
              <span className="w-8 h-[1px] opacity-30" style={{ backgroundColor: colors.brightOrange }} />
              <span className="text-[8px] font-black uppercase tracking-widest" style={{ color: colors.darkOrange }}>Defining Active Living</span>
              <span className="w-8 h-[1px] opacity-30" style={{ backgroundColor: colors.brightOrange }} />
           </div>
        </div>
      </div>

      {/* THE "LENS SHUTTER" REVEAL (Clean blackish curtains) */}
      <div className={`absolute inset-0 z-50 pointer-events-none flex`}>
        <div 
          className={`h-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.77,0,0.175,1)] w-1/2 origin-left ${stage === 'reveal' ? 'scale-x-0' : 'scale-x-1'}`} 
          style={{ backgroundColor: colors.blackish }}
        />
        <div 
          className={`h-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.77,0,0.175,1)] w-1/2 origin-right ${stage === 'reveal' ? 'scale-x-0' : 'scale-x-1'}`} 
          style={{ backgroundColor: colors.blackish }}
        />
      </div>

    </div>
  );
}
