"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Heart, Sparkles, Clock, Award, Smile } from "lucide-react";

export default function TrustBar() {
  const trustItems = [
    {
      icon: ShieldCheck,
      title: "7 Days Free Repair",
      description: "Complete guarantee on all sets",
    },
    {
      icon: Heart,
      title: "Identifies as Women-Owned",
      description: "Founded & led by Isha",
    },
    {
      icon: Sparkles,
      title: "LGBTQ+ Friendly Space",
      description: "Warm & inclusive environment",
    },
    {
      icon: Clock,
      title: "By-Appointment Only",
      description: "No rush, 1-on-1 dedicated care",
    },
    {
      icon: Award,
      title: "4.6★ Rated Studio",
      description: "162+ Verified Google Reviews",
    },
    {
      icon: Smile,
      title: "Complimentary Perks",
      description: "Foot massage & refreshments",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className="bg-[#F7F1E7] py-12 border-y border-[#D4AF7A]/30 relative z-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5"
        >
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="glass-card-light p-5 rounded-2xl flex flex-col items-center text-center cursor-pointer border border-[#D4AF7A]/40 shadow-sm hover:shadow-md hover:border-[#C4703F] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-white text-[#D4AF7A] border border-[#D4AF7A]/30 flex items-center justify-center mb-3 shadow-sm group-hover:bg-[#C4703F] group-hover:text-white group-hover:border-[#C4703F] transition-colors">
                  <Icon className="w-5 h-5 transition-colors" />
                </div>
                <h4 className="text-xs font-bold text-[#1D1B18] mb-1">{item.title}</h4>
                <p className="text-[11px] text-[#57524C] leading-snug font-light">{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
