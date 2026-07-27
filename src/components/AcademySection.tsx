"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, MessageCircle, BookOpen, Award, Users, ShieldCheck } from "lucide-react";

export default function AcademySection() {
  const courseModules = [
    {
      title: "Module 1: Nail Anatomy & Prep",
      description: "Sanitization protocols, cuticle work, nail plate preparation, and nail health assessment.",
    },
    {
      title: "Module 2: Extensions & Gel Application",
      description: "Form application, tip placement, gel building, acrylic overlays, and shaping techniques.",
    },
    {
      title: "Module 3: Advanced 3D Nail Art & Chrome",
      description: "Hand-painted art, 3D floral sculpting, metallic chrome, cat-eye, and rhinestone placement.",
    },
    {
      title: "Module 4: Client Marketing & Studio Business",
      description: "How to price services, build Instagram portfolio, handle client booking, and open your own salon.",
    },
  ];

  const highlights = [
    { icon: Award, title: "Official Certification", desc: "Recognized industry credential" },
    { icon: BookOpen, title: "100% Practical", desc: "Work on live models & tip wheels" },
    { icon: Users, title: "Small Batches", desc: "1-on-1 focus from Isha" },
    { icon: ShieldCheck, title: "Starter Kit Included", desc: "UV lamp, brushes & gel polishes" },
  ];

  const whatsappUrl =
    "https://wa.me/918652748030?text=" +
    encodeURIComponent("Hi Isha! I am interested in joining the Prishcious Nail Academy. Please share course details and upcoming batch dates.");

  return (
    <section id="academy" className="py-24 bg-[#14110D] text-white relative overflow-hidden">
      {/* Ambient Accent Orbs */}
      <div className="absolute top-0 right-0 w-[35rem] h-[35rem] bg-[#C4703F]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-[#D4AF7A]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Tag */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#D4AF7A] glass-pill-dark px-4 py-1.5 rounded-full"
          >
            <GraduationCap className="w-3.5 h-3.5 text-[#D4AF7A]" />
            <span>PRISHCIOUS ACADEMY</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
            className="text-3xl sm:text-5xl font-serif font-bold leading-tight mb-4 mt-3"
          >
            Launch Your Career as a{" "}
            <span className="relative inline-block text-[#D4AF7A] italic font-normal">
              Certified Nail Artist
              {/* Gold SVG Animated Underline */}
              <motion.svg
                viewBox="0 0 300 20"
                className="absolute -bottom-2 left-0 w-full h-4 text-[#D4AF7A] pointer-events-none"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <motion.path
                  d="M 5 15 Q 150 0 295 15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.4, ease: "easeInOut" }}
                />
              </motion.svg>
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
            className="text-base text-white/70 font-light"
          >
            Turn your passion for nail art into a lucrative profession. Learn directly from Isha in our intensive masterclass modules in Ghatkopar East.
          </motion.p>
        </div>

        {/* Highlights Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] as const }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-pill-dark p-5 rounded-2xl flex items-center gap-4 border border-[#D4AF7A]/30"
              >
                <div className="w-12 h-12 rounded-xl bg-[#C4703F] text-white flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{item.title}</h4>
                  <p className="text-xs text-white/60 mt-0.5 font-light">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Course Modules */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
            className="lg:col-span-7 space-y-4"
          >
            <h3 className="text-2xl font-serif font-bold text-white mb-6">Masterclass Curriculum Overview</h3>
            
            {courseModules.map((module, idx) => (
              <motion.div
                key={idx}
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="glass-panel-hero p-6 rounded-2xl border border-[#D4AF7A]/30 hover:border-[#C4703F] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF7A] bg-[#C4703F]/20 px-2.5 py-1 rounded-md border border-[#D4AF7A]/20">
                    Module 0{idx + 1}
                  </span>
                  <h4 className="text-lg font-serif font-bold text-white">{module.title}</h4>
                </div>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
                  {module.description}
                </p>
              </motion.div>
            ))}

            <div className="pt-4">
              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-sm font-bold text-white bg-[#C4703F] hover:bg-[#A6562A] px-8 py-4 rounded-full shadow-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Request Course Syllabus & Fee Structure</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: Workshop Studio Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
            className="lg:col-span-5"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative rounded-3xl overflow-hidden border border-[#D4AF7A]/40 luxury-card-shadow aspect-[4/5] bg-[#14110D]"
            >
              <Image
                src="/images/academy_class.png"
                alt="Prishcious Nail Academy Masterclass Workstation"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14110D]/90 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glass-panel-hero border border-[#D4AF7A]/30">
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#D4AF7A]">Next Batch Enrolling</span>
                <h4 className="text-lg font-serif font-bold text-white mt-1">Limited Seats per Batch</h4>
                <p className="text-xs text-white/70 mt-1">Ghatkopar East Studio, Mumbai</p>
              </div>
            </motion.div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
