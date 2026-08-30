"use client";

import React, { useState, useEffect } from "react";
import { ChevronDown, Star, MapPin } from "lucide-react";
import { motion } from "framer-motion";

// --- MAIN HERO SECTION ---
export default function HeroSection({ onOpenPopup }) {
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Check if it's a mobile device
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    // If mobile, don't run any popup logic
    if (isMobile) return;

    // Logic for Desktop (Exit Intent)
    const handleMouseLeave = (e) => {
      // Trigger ONLY when mouse moves above the top edge (clientY <= 5)
      if (e.clientY <= 5 && !hasShown) {
        onOpenPopup?.();
        setHasShown(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hasShown, onOpenPopup]);

  const colors = {
    blackish: "#041a14",      
    vibrantOrange: "#F36F21", 
    goldenYellow: "#F4B400",  
    deepOrange: "#D84315",    
    warmCream: "#FFF4E6",     
    premiumVanilla: "#FFF9F0",
  };

  return (
    <>
      <section id="hero" className="w-full min-h-screen bg-white px-4 py-6 md:px-8 lg:px-12 flex flex-col font-sans">
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}
            className="rounded-[2rem] sm:rounded-[3rem] p-7 sm:p-10 md:p-16 lg:p-20 flex flex-col justify-center items-center text-center relative overflow-hidden"
            style={{ backgroundColor: colors.blackish }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#F36F21]/10 rounded-full -mr-20 -mt-20 blur-3xl" />
            <h1 className="font-serif text-[2.5rem] sm:text-5xl md:text-6xl lg:text-7xl leading-[1.08] tracking-[-0.04em] relative z-10 text-white max-w-full">
              <span className="block">Experience The</span>
              <span className="block">
                New Way Of <br className="sm:hidden" />
                <span className="italic font-light" style={{ color: colors.vibrantOrange }}>Active</span> Living
              </span>
            </h1>
            <p className="mt-8 text-white/60 text-lg max-w-md font-medium leading-relaxed relative z-10">
              Discover Subham Kishori Heights, Dibrugarh’s first "Active Lifestyle" landmark designed for 65 exclusive families.
            </p>
            <div className="mt-5 relative z-10 inline-flex items-center gap-2 rounded-full border border-[#F36F21]/30 bg-[#F36F21]/10 px-5 py-2.5 text-[#F4B400] shadow-[0_8px_24px_rgba(243,111,33,0.08)]">
              <MapPin className="h-4 w-4" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em]">Seujpur, Dibrugarh</span>
            </div>
            <div className="mt-12 flex flex-col items-center gap-6 relative z-10">
              <button onClick={() => onOpenPopup?.()} className="flex items-center gap-2 px-10 py-4 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-2xl text-white group" style={{ backgroundColor: colors.deepOrange }}>
                Download Brochure <ChevronDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }}
            className="relative w-full h-full min-h-[300px] sm:min-h-[350px] rounded-[3rem] overflow-hidden group shadow-sm"
          >
            <img src="/night.webp" alt="Subham Kishori Heights" className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/10" />
            
            {/* UPDATED PREMIUM BADGE - Reduced mobile size */}
            <motion.div 
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-3 right-3 md:bottom-10 md:right-10 
                backdrop-blur-xl border border-white/20
                flex flex-col items-center justify-center text-center
                h-[85px] w-[85px] md:h-[130px] md:w-[130px]
                -rotate-12 transition-all duration-300 hover:scale-110 hover:rotate-0 z-20 overflow-hidden" 
              style={{ 
                borderRadius: "35% 65% 68% 32% / 41% 33% 67% 59%",
                background: `linear-gradient(135deg, ${colors.deepOrange}ee, ${colors.vibrantOrange}dd)`,
                boxShadow: "0 10px 30px -5px rgba(216, 67, 21, 0.4)",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none" />
              <div className="relative z-10 flex flex-col items-center leading-none text-white">
                <Star className="w-3 h-3 md:w-4 md:h-4 mb-0.5 md:mb-1 fill-white animate-pulse" />
                <span className="block text-[8px] md:text-[11px] uppercase font-black tracking-wider md:tracking-widest opacity-80 mb-0.5 md:mb-1">Starting at</span>
                <div className="flex items-baseline">
                  <span className="text-lg md:text-3xl font-serif font-bold tracking-tighter">90</span>
                  <span className="text-[9px] md:text-[13px] font-bold ml-0.5">LAC</span>
                </div>
                <div className="w-4 md:w-6 h-0.5 bg-white/40 mt-0.5 md:mt-1 rounded-full" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </>
  );
}
