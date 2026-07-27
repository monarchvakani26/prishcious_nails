"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function HeroNailReveal() {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setRevealed(true);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center p-2 select-none">
      
      {/* Background Outer Frame & Glow */}
      <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tr from-[#C4703F]/20 via-[#D4AF37]/10 to-transparent blur-xl pointer-events-none" />

      {/* Main Card Container */}
      <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden luxury-card-shadow border border-[#E8DCCB] bg-[#FAF6F0]">
        
        {/* Base Unpainted Canvas View (Skelton / Fine Outline) */}
        <div className="absolute inset-0 bg-[#F3ECE1] flex items-center justify-center">
          <Image
            src="/images/hero_nail_art.png"
            alt="Base Canvas"
            fill
            className="object-cover object-center grayscale contrast-75 opacity-25"
          />
        </div>

        {/* Paint Stroke Mask Reveal Frame */}
        <motion.div
          initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
          animate={{
            clipPath: revealed
              ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
              : "polygon(0 0, 0 0, 0 100%, 0% 100%)",
          }}
          transition={{
            duration: 1.8,
            ease: [0.16, 1, 0.3, 1] as const,
            delay: 0.3,
          }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src="/images/hero_nail_art.png"
            alt="Prishcious Luxury Gel Artistry"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />

          {/* Continuous Shimmer Sweep across the polished gel */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "200%" }}
            transition={{
              repeat: Infinity,
              repeatDelay: 3.5,
              duration: 1.6,
              ease: "easeInOut",
            }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 pointer-events-none"
          />
        </motion.div>

        {/* Animated Brush Stroke Visual Overlay during reveal */}
        <motion.div
          initial={{ left: "0%", opacity: 1 }}
          animate={{
            left: revealed ? "100%" : "0%",
            opacity: revealed ? 0 : 1,
          }}
          transition={{
            duration: 1.8,
            ease: [0.16, 1, 0.3, 1] as const,
            delay: 0.3,
          }}
          className="absolute top-0 bottom-0 w-8 -ml-4 z-20 pointer-events-none flex flex-col items-center justify-center"
        >
          {/* Paint Stroke Line */}
          <div className="w-1.5 h-full bg-[#C4703F] shadow-[0_0_15px_#C4703F]" />
          
          {/* Stylized Brush Tip */}
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="absolute top-1/3 w-8 h-8 rounded-full bg-[#C4703F] border-2 border-white shadow-lg flex items-center justify-center"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
          </motion.div>
        </motion.div>

        {/* Finish Sparkle Burst Triggered on Reveal Complete */}
        {revealed && (
          <>
            <motion.div
              initial={{ scale: 0, opacity: 0, rotate: -45 }}
              animate={{ scale: [0, 1.4, 1], opacity: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 1.9, ease: "backOut" }}
              className="absolute top-8 right-8 z-30 pointer-events-none"
            >
              <div className="relative">
                <Sparkles className="w-10 h-10 text-[#D4AF37] fill-[#D4AF37] drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]" />
                <motion.div
                  animate={{ scale: [1, 1.6, 1], opacity: [0.8, 0, 0.8] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute inset-0 w-10 h-10 rounded-full bg-[#D4AF37]/30 blur-sm"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.2, 1], opacity: 1 }}
              transition={{ duration: 0.8, delay: 2.2, ease: "backOut" }}
              className="absolute bottom-16 left-8 z-30 pointer-events-none"
            >
              <Sparkles className="w-6 h-6 text-[#C4703F] fill-[#C4703F] drop-shadow-[0_0_8px_rgba(196,112,63,0.8)]" />
            </motion.div>
          </>
        )}

        {/* Bottom Floating Signature Artistry Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-white/60 shadow-lg flex items-center justify-between z-20"
        >
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#C4703F]">
              Signature Reveal Motion
            </span>
            <h3 className="text-sm font-serif font-bold text-[#1D1B18]">
              Terracotta & Gold Chrome Gel Set
            </h3>
          </div>
          <div className="w-9 h-9 rounded-full bg-[#FAF6F0] flex items-center justify-center border border-[#E8DCCB]">
            <Sparkles className="w-4 h-4 text-[#C4703F]" />
          </div>
        </motion.div>

      </div>
    </div>
  );
}
