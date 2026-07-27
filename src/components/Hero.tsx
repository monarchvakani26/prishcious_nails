"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, MessageCircle, ArrowRight, ShieldCheck, Sparkles, MapPin, ChevronDown } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax scroll effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const whatsappUrl =
    "https://wa.me/918652748030?text=" +
    encodeURIComponent("Hi Isha! I would like to book a nail appointment at Prishcious Nails Ghatkopar East.");

  const titleWords = ["Precision", "Nail", "Artistry.", "Unapologetic", "Luxury."];

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-[#14110D] text-white"
    >
      {/* Cinematic Background Layer with Ken Burns Slow Zoom */}
      <motion.div
        style={{ y: heroY, scale: heroScale }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        {/* Animated Background Image */}
        <div className="relative w-full h-full animate-kenburns">
          <Image
            src="/images/hero_nail_art.png"
            alt="Cinematic Nail Artistry Background"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center filter brightness-90 contrast-110"
          />
        </div>

        {/* Espresso Scrim Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#14110D] via-[#14110D]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14110D] via-transparent to-[#14110D]/60" />
      </motion.div>

      {/* Decorative Champagne Gold Orbs */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#D4AF7A]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[30rem] h-[30rem] bg-[#C4703F]/15 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Glassmorphism Hero Panel */}
          <motion.div style={{ opacity: textOpacity }} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel-hero p-8 sm:p-12 rounded-3xl"
            >
              {/* Eyebrow Tag */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill-dark mb-6"
              >
                <div className="flex items-center gap-1 text-[#D4AF7A]">
                  <Star className="w-3.5 h-3.5 fill-[#D4AF7A]" />
                  <span className="text-xs font-bold text-white">4.6★</span>
                </div>
                <span className="text-xs text-[#D4AF7A]/40">•</span>
                <span className="text-[11px] font-semibold text-white/80">162 Reviews</span>
                <span className="text-xs text-[#D4AF7A]/40">•</span>
                <span className="text-[11px] font-semibold text-[#D4AF7A] flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> Ghatkopar East
                </span>
              </motion.div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif tracking-tight font-bold text-white leading-[1.06] mb-6">
                {titleWords.map((word, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.2 + index * 0.08,
                      ease: [0.16, 1, 0.3, 1] as const,
                    }}
                    className={`inline-block mr-3 ${
                      word === "Artistry." || word === "Luxury."
                        ? "text-[#D4AF7A] italic font-normal"
                        : ""
                    }`}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.65, ease: [0.16, 1, 0.3, 1] as const }}
                className="text-base sm:text-lg text-white/80 max-w-xl leading-relaxed mb-8 font-light"
              >
                Step into Ghatkopar’s premier appointment-only studio & academy by <strong className="text-white font-semibold">Isha</strong>. 
                Bespoke gel extensions, intricate custom 3D art, microblading & lush lash lifts — backed by our signature <span className="text-[#D4AF7A] font-semibold">7-Day Free Repair Guarantee</span>.
              </motion.p>

              {/* CTAs with Spring Physics */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.75, ease: [0.16, 1, 0.3, 1] as const }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
              >
                <motion.a
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 text-sm font-bold text-white bg-[#C4703F] hover:bg-[#A6562A] px-8 py-4 rounded-full shadow-[0_0_25px_rgba(196,112,63,0.4)] transition-colors group"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  href="#gallery"
                  className="flex items-center justify-center gap-2 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-[#D4AF7A]/30 px-7 py-4 rounded-full transition-colors backdrop-blur-md"
                >
                  <Sparkles className="w-4 h-4 text-[#D4AF7A]" />
                  <span>View Our Work</span>
                </motion.a>
              </motion.div>

            </motion.div>
          </motion.div>

          {/* Right Column: Floating Oscillating Glass Feature Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="lg:col-span-5 relative"
          >
            {/* Bobbing Animation Container */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative mx-auto max-w-md"
            >
              <div className="relative rounded-3xl overflow-hidden border border-[#D4AF7A]/40 shadow-[0_20px_50px_rgba(0,0,0,0.5)] aspect-[4/5]">
                <Image
                  src="/images/isha_working.png"
                  alt="Isha applying luxury nail extensions"
                  fill
                  priority
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110D] via-transparent to-transparent opacity-80" />

                {/* Floating Glass Pill inside Image */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel-hero backdrop-blur-xl flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#D4AF7A]">
                      Signature Artistry
                    </span>
                    <h3 className="text-sm font-serif font-bold text-white mt-0.5">
                      Hand-Crafted Gold Leaf & 3D Art
                    </h3>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#C4703F] text-white flex items-center justify-center shadow-md">
                    <Sparkles className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Floating Guarantee Badge */}
              <motion.div
                whileHover={{ scale: 1.06 }}
                className="absolute -bottom-5 -left-5 bg-[#14110D]/90 backdrop-blur-md p-4 rounded-2xl border border-[#D4AF7A]/40 shadow-2xl flex items-center gap-3 z-30"
              >
                <div className="w-10 h-10 rounded-full bg-[#C4703F] text-white flex items-center justify-center font-serif font-bold text-sm shadow-md">
                  7D
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">7 Days Free Repair</h4>
                  <p className="text-[10px] text-white/70">100% Quality Assurance</p>
                </div>
              </motion.div>

            </motion.div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#story"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 text-[10px] uppercase tracking-[0.25em] font-bold text-white/60 hover:text-[#D4AF7A] transition-colors"
      >
        <span>Scroll to Explore</span>
        <ChevronDown className="w-4 h-4 text-[#D4AF7A]" />
      </motion.a>
    </section>
  );
}
