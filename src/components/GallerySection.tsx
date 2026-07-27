"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Maximize2, X, MessageCircle, Heart } from "lucide-react";

interface GalleryItem {
  id: string;
  title: string;
  category: "nails" | "3d-art" | "lashes" | "academy";
  categoryLabel: string;
  image: string;
  description: string;
  aspectRatio: string;
  rotation: number;
}

export default function GallerySection() {
  const [filter, setFilter] = useState<string>("all");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: "1",
      title: "Terracotta & Gold Chrome Art Set",
      category: "3d-art",
      categoryLabel: "3D Custom Art",
      image: "/images/hero_nail_art.png",
      description: "Hand-crafted almond extensions featuring gold leaf foil line work and warm nude gel base.",
      aspectRatio: "aspect-[4/5]",
      rotation: -1.5,
    },
    {
      id: "2",
      title: "Hand-Crafted 3D Floral Embellishments",
      category: "3d-art",
      categoryLabel: "Signature 3D Art",
      image: "/images/nail_art_3d.png",
      description: "Sculpted 3D acrylic roses with micro-pearl accents on a clear gel overlay.",
      aspectRatio: "aspect-square",
      rotation: 1.2,
    },
    {
      id: "3",
      title: "Fluffy Brow Lamination & Lash Extensions",
      category: "lashes",
      categoryLabel: "Lashes & Brows",
      image: "/images/lashes_brows.png",
      description: "Russian volume lash extensions paired with keratin brow lamination for a glamorous finish.",
      aspectRatio: "aspect-[4/3]",
      rotation: -1,
    },
    {
      id: "4",
      title: "Academy Workshop Workstation",
      category: "academy",
      categoryLabel: "Prishcious Academy",
      image: "/images/academy_class.png",
      description: "Professional student practice setup with LED curing lamps, precision brushes & color swatches.",
      aspectRatio: "aspect-[4/5]",
      rotation: 1.8,
    },
    {
      id: "5",
      title: "Custom Nail Studio Experience",
      category: "nails",
      categoryLabel: "Boutique Studio",
      image: "/images/isha_working.png",
      description: "Warm, relaxing atmosphere with 1-on-1 personal artist consultation in Ghatkopar East.",
      aspectRatio: "aspect-square",
      rotation: -1.2,
    },
  ];

  const filteredItems =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  return (
    <section id="gallery" className="py-24 bg-[#EFE8DC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#C4703F] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>VISUAL PORTFOLIO</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1D1B18]">
              Our Gallery of <span className="text-[#C4703F] italic font-normal">Excellence</span>
            </h2>
          </motion.div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
            className="flex flex-wrap gap-2 mt-6 md:mt-0"
          >
            {[
              { id: "all", label: "All Work" },
              { id: "3d-art", label: "3D Custom Art" },
              { id: "nails", label: "Gel Extensions" },
              { id: "lashes", label: "Lashes & Brows" },
              { id: "academy", label: "Academy" },
            ].map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                onClick={() => setFilter(tab.id)}
                className={`text-xs font-semibold px-4 py-2 rounded-full transition-colors duration-300 ${
                  filter === tab.id
                    ? "bg-[#C4703F] text-white shadow-md"
                    : "bg-white text-[#57524C] hover:bg-[#F7F1E7] border border-[#D4AF7A]/30"
                }`}
              >
                {tab.label}
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Gallery Grid with Editorial Aspect Ratios */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.88, rotate: item.rotation * 2 }}
                animate={{ opacity: 1, scale: 1, rotate: item.rotation }}
                whileHover={{ scale: 1.04, rotate: 0, zIndex: 10 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1] as const,
                  type: "spring",
                  stiffness: 300,
                  damping: 25,
                }}
                onClick={() => setSelectedImage(item)}
                className={`group relative rounded-3xl overflow-hidden bg-white border border-[#D4AF7A]/40 luxury-card-shadow cursor-pointer ${item.aspectRatio}`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
                />

                {/* Glassmorphism Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#14110D]/90 via-[#14110D]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between">
                  <div className="flex justify-end">
                    <div className="w-10 h-10 rounded-full glass-pill-dark text-white flex items-center justify-center">
                      <Maximize2 className="w-4 h-4 text-[#D4AF7A]" />
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[#D4AF7A] glass-pill-dark px-2.5 py-1 rounded-full">
                      {item.categoryLabel}
                    </span>
                    <h3 className="text-lg font-serif font-bold text-white mt-2">{item.title}</h3>
                    <p className="text-xs text-white/80 line-clamp-2 mt-1 font-light">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 z-50 bg-[#14110D]/80 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white max-w-4xl w-full rounded-3xl overflow-hidden luxury-card-shadow relative grid grid-cols-1 md:grid-cols-2 border border-[#D4AF7A]/40"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors"
                >
                  <X className="w-5 h-5 text-[#D4AF7A]" />
                </button>

                {/* Modal Image */}
                <div className="relative h-72 md:h-full min-h-[300px] bg-[#14110D]">
                  <Image
                    src={selectedImage.image}
                    alt={selectedImage.title}
                    fill
                    className="object-cover object-center"
                  />
                </div>

                {/* Modal Info */}
                <div className="p-8 flex flex-col justify-between bg-[#F7F1E7]">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#C4703F] bg-[#F7EFE8] px-3 py-1 rounded-full border border-[#C4703F]/20">
                      {selectedImage.categoryLabel}
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-[#1D1B18] mt-4 mb-3">
                      {selectedImage.title}
                    </h3>
                    <p className="text-sm text-[#57524C] leading-relaxed mb-6 font-light">
                      {selectedImage.description}
                    </p>

                    <div className="p-4 rounded-2xl bg-white border border-[#D4AF7A]/30 mb-6">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#1D1B18] mb-1">
                        <Heart className="w-4 h-4 text-[#C4703F] fill-[#C4703F]" />
                        <span>Prishcious Quality Guarantee</span>
                      </div>
                      <p className="text-xs text-[#57524C]">
                        All nail extension designs include 7 days free repair & complimentary consultation with Isha.
                      </p>
                    </div>
                  </div>

                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    href={
                      "https://wa.me/918652748030?text=" +
                      encodeURIComponent(`Hi Isha! I saw "${selectedImage.title}" in your website gallery and want a similar set!`)
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 text-sm font-bold text-white bg-[#C4703F] hover:bg-[#A6562A] py-3.5 rounded-full shadow-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Get This Design on WhatsApp</span>
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
