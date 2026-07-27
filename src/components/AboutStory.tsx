"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Sparkles, CheckCircle2, MessageCircle } from "lucide-react";

export default function AboutStory() {
  const points = [
    "1-on-1 Personalized Consultation for every client",
    "Expertise in complex, intricate custom 3D nail art & gel overlays",
    "Strict medical-grade sanitization protocols for every tool",
    "Signature 7-Day Free Repair policy on all nail sets",
    "Complimentary foot massage perks for ultimate relaxation",
  ];

  const whatsappUrl =
    "https://wa.me/918652748030?text=" +
    encodeURIComponent("Hi Isha, I read about Prishcious Nails and would like to consult with you for a custom set.");

  return (
    <section id="story" className="py-24 bg-[#F7F1E7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Story Frame with Candid Imagery */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
            className="lg:col-span-5 relative"
          >
            <div className="relative">
              {/* Secondary Layer Image */}
              <div className="absolute -bottom-6 -right-6 w-3/4 h-3/4 rounded-[2rem] overflow-hidden border-2 border-[#D4AF7A]/50 shadow-lg -z-10 hidden sm:block">
                <Image
                  src="/images/isha_portrait.png"
                  alt="Isha Portrait"
                  fill
                  className="object-cover object-center filter brightness-95"
                />
              </div>

              {/* Main Candid Image Container */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="relative rounded-[2rem] overflow-hidden luxury-card-shadow border border-[#D4AF7A]/40 aspect-[4/5] bg-white"
              >
                <Image
                  src="/images/isha_working.png"
                  alt="Isha Founder applying gold leaf nail art"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110D]/75 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#D4AF7A]">
                    Founder & Lead Artist
                  </span>
                  <h3 className="text-2xl font-serif font-bold mt-1">Isha</h3>
                  <p className="text-xs text-white/80 mt-0.5">Prishcious Nails & Academy Ghatkopar East</p>
                </div>
              </motion.div>

              {/* Floating Glassmorphism Quote Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] as const }}
                className="absolute -top-6 -right-4 sm:-right-8 glass-card-light p-5 rounded-2xl max-w-xs z-20"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex text-[#D4AF7A]">
                    {[...Array(5)].map((_, i) => (
                      <Sparkles key={i} className="w-3.5 h-3.5 fill-[#D4AF7A]" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-[#1D1B18]">4.6★ Verified</span>
                </div>
                <p className="text-xs italic text-[#57524C] leading-relaxed">
                  &ldquo;Isha is the sweetest and truly the best. She is always excited to experiment and create complex designs!&rdquo;
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] as const }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Eyebrow Label */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#C4703F] mb-3 bg-[#F7EFE8] px-3.5 py-1.5 rounded-full w-max border border-[#C4703F]/20"
            >
              <Heart className="w-3.5 h-3.5 fill-[#C4703F]" />
              <span>THE PRISHCIOUS STORY</span>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] as const }}
              className="text-3xl sm:text-5xl font-serif font-bold text-[#1D1B18] leading-tight mb-6"
            >
              Where Meticulous Precision Meets <span className="text-[#C4703F] italic font-normal">Warm Hospitality</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
              className="text-base text-[#57524C] leading-relaxed mb-4 font-light"
            >
              Founded by lead artist <strong className="text-[#1D1B18] font-semibold">Isha</strong>, Prishcious Nails was built on a simple promise: to provide women in Ghatkopar East with a luxury, unhurried nail boutique experience where your nails are treated as delicate works of art.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] as const }}
              className="text-base text-[#57524C] leading-relaxed mb-8 font-light"
            >
              We reject assembly-line salon culture. Every appointment is a 1-on-1 creative session where Isha carefully listens to your aesthetic ideas, selects premium gel formulations, and ensures flawless execution.
            </motion.p>

            {/* Checklist */}
            <div className="space-y-3 mb-8">
              {points.map((point, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: 0.4 + idx * 0.08 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#C4703F] shrink-0" />
                  <span className="text-sm font-semibold text-[#1D1B18]">{point}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div>
              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm font-bold text-white bg-[#C4703F] hover:bg-[#A6562A] px-7 py-3.5 rounded-full shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat Directly with Isha</span>
              </motion.a>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
