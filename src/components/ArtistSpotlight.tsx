"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Award, Star, MessageCircle } from "lucide-react";

export default function ArtistSpotlight() {
  const reviewsAboutIsha = [
    {
      quote: "Isha is the sweetest and truly the best! She is always excited to experiment and create complex designs for my nail sets, always listens to my ideas.",
      author: "Akruti Viras",
      badge: "Local Review",
    },
    {
      quote: "Isha is the best choice for top-notch nail art at budget-friendly rates. Neat finish and super lightweight extensions!",
      author: "Lazari Sarang",
      badge: "Local Guide",
    },
    {
      quote: "Owner is really polite and the work is clean and nice. Lovely experience getting temporary extensions with custom art.",
      author: "Mahima Pal",
      badge: "Verified Client",
    },
  ];

  return (
    <section id="isha" className="py-24 bg-[#F7F1E7] relative overflow-hidden">
      {/* Ambient Accent Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-[#C4703F]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Tag */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#C4703F] mb-3 bg-[#F7EFE8] px-4 py-1.5 rounded-full border border-[#C4703F]/20"
          >
            <Award className="w-3.5 h-3.5" />
            <span>ARTIST SPOTLIGHT</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-serif font-bold text-[#1D1B18] leading-tight mb-4"
          >
            Meet <span className="text-[#C4703F] italic font-normal">Isha</span> — Owner & Lead Artist
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base text-[#57524C] font-light"
          >
            The artist behind Ghatkopar’s most talked-about nail extensions. Renowned for custom 3D art, warm hospitality, and 100% precision care.
          </motion.p>
        </div>

        {/* Spotlight Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Portrait & Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl overflow-hidden bg-[#14110D] border border-[#D4AF7A]/40 luxury-card-shadow aspect-[4/5]">
              <Image
                src="/images/isha_portrait.png"
                alt="Isha Lead Artist Prishcious Nails"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14110D]/80 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 text-white flex items-end justify-between">
                <div>
                  <h3 className="text-2xl font-serif font-bold">Isha</h3>
                  <p className="text-xs text-[#D4AF7A] font-medium">Founder & Master Educator</p>
                </div>

                <div className="glass-pill-dark px-3.5 py-1.5 rounded-full text-white text-xs font-bold flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-[#D4AF7A] text-[#D4AF7A]" />
                  <span>4.6★ Rated</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Quotes & Praise */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col justify-center gap-6"
          >
            <div className="space-y-4">
              {reviewsAboutIsha.map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="bg-white p-6 rounded-2xl border border-[#D4AF7A]/30 luxury-card-shadow hover:border-[#C4703F] transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#C4703F] bg-[#F7EFE8] px-3 py-1 rounded-full border border-[#C4703F]/20">
                      {item.badge}
                    </span>
                    <div className="flex text-[#D4AF7A]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF7A]" />
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-[#1D1B18] font-serif italic leading-relaxed mb-3">
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  <div className="flex items-center gap-2 text-xs font-bold text-[#57524C]">
                    <Heart className="w-3.5 h-3.5 text-[#C4703F]" />
                    <span>{item.author}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Direct Booking CTA */}
            <div className="pt-2">
              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                href={
                  "https://wa.me/918652748030?text=" +
                  encodeURIComponent("Hi Isha! I saw your client reviews and would love to book a nail session directly with you.")
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm font-bold text-white bg-[#C4703F] hover:bg-[#A6562A] px-8 py-4 rounded-full shadow-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book Your Session with Isha</span>
              </motion.a>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
