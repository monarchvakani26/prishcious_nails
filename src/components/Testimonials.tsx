"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Star, Quote, CheckCircle } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "Only place I trust with my monthly set of nails because I always leave 100% satisfied! Isha is the sweetest and truly the best. She’s always excited to experiment and create complex 3D designs for my nail sets.",
      author: "Akruti Viras",
      role: "Regular Monthly Client",
      service: "Custom 3D Gel Extensions",
      rating: 5,
    },
    {
      quote:
        "I recently got temporary nail extensions done and I’m absolutely in love with them! The finish looks super neat, lightweight, and classy. The owner Isha is so polite and precise with her work.",
      author: "Lazari Sarang",
      role: "Local Guide",
      service: "Temporary Extensions & Art",
      rating: 5,
    },
    {
      quote:
        "Had a lovely experience getting my nails done at Prishcious Salon in Ghatkopar. The final result was elegant and beautifully executed. The complimentary foot massage during the session was such a thoughtful touch!",
      author: "Mahima Pal",
      role: "Local Guide",
      service: "Gel Extensions & Foot Massage Perk",
      rating: 5,
    },
    {
      quote:
        "Isha is hands down the best choice for top-notch custom nail art at budget-friendly rates in Ghatkopar East. High-end aesthetic without the crazy salon markup!",
      author: "Pooja Shah",
      role: "Verified Google Review",
      service: "Custom Nail Art & Lashes",
      rating: 5,
    },
    {
      quote:
        "Clean, precise work and zero damage to natural nails. The 7-day repair guarantee gave me total confidence for my wedding nails!",
      author: "Simran Mehta",
      role: "Bridal Client",
      service: "Bridal Chrome & 3D Pearls",
      rating: 5,
    },
  ];

  const marqueeItems = [...testimonials, ...testimonials];
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section id="reviews" className="py-24 bg-[#F7F1E7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        
        {/* Header with Google Rating Badge */}
        <div className="flex flex-col md:flex-row md:items-end justify-between">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#C4703F] mb-3 bg-[#F7EFE8] px-4 py-1.5 rounded-full border border-[#C4703F]/20">
              <Star className="w-3.5 h-3.5 fill-[#C4703F]" />
              <span>VERIFIED CLIENT LOVE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1D1B18]">
              Loved by <span className="text-[#C4703F] italic font-normal">Ghatkopar</span>
            </h2>
          </motion.div>

          {/* Google Rating Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
            className="mt-6 md:mt-0 flex items-center gap-4 bg-white px-6 py-3.5 rounded-2xl border border-[#D4AF7A]/30 luxury-card-shadow"
          >
            <div className="flex items-center gap-1.5 text-2xl font-bold font-serif text-[#1D1B18]">
              <span>4.6</span>
              <div className="flex text-[#D4AF7A]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4AF7A]" />
                ))}
              </div>
            </div>
            <div className="h-8 w-px bg-[#D4AF7A]/30" />
            <div>
              <p className="text-xs font-bold text-[#1D1B18]">162 Google Reviews</p>
              <p className="text-[11px] text-[#57524C]">Prishcious Nails & Academy</p>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Infinite Horizontal Scrolling Marquee */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="w-full overflow-hidden relative cursor-grab active:cursor-grabbing py-4"
      >
        {/* Fade Gradients */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#F7F1E7] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#F7F1E7] to-transparent z-10 pointer-events-none" />

        <motion.div
          animate={{ x: isPaused ? undefined : ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 35,
          }}
          className="flex gap-6 w-max"
        >
          {marqueeItems.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-[320px] sm:w-[420px] shrink-0 bg-white p-8 rounded-3xl border border-[#D4AF7A]/30 luxury-card-shadow flex flex-col justify-between relative"
            >
              <div>
                <Quote className="w-10 h-10 text-[#C4703F]/15 absolute top-6 right-6" />

                <div className="flex text-[#D4AF7A] mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF7A]" />
                  ))}
                </div>

                <p className="text-sm sm:text-base font-serif text-[#1D1B18] leading-relaxed italic mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#D4AF7A]/20 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-[#1D1B18] flex items-center gap-1.5">
                    {item.author}
                    <CheckCircle className="w-3.5 h-3.5 text-[#C4703F]" />
                  </h4>
                  <p className="text-[11px] text-[#57524C]">{item.role}</p>
                </div>

                <span className="text-[10px] font-semibold text-[#C4703F] bg-[#F7EFE8] px-2.5 py-1 rounded-full border border-[#C4703F]/20">
                  {item.service}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}
