"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, MessageCircle, ArrowRight, Check, Clock } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      id: "nail-extensions",
      category: "nails",
      isFeatured: true,
      title: "Nail Extensions & Custom 3D Art",
      tag: "Signature Offering",
      description:
        "Our #1 most loved service. From lightweight gel extensions to hand-painted 3D art, chrome accents, and French extensions tailored to your aesthetic.",
      image: "/images/hero_nail_art.png",
      features: [
        "Gel & Temporary Extensions",
        "Hand-painted 3D Flower & Pearl Art",
        "Cat-Eye & Chrome Finishes",
        "Includes 7-Day Free Repair",
      ],
      duration: "90 - 120 mins",
      price: "From ₹1,200",
    },
    {
      id: "brows",
      category: "brows",
      isFeatured: false,
      title: "Brow Lamination & Shaping",
      tag: "Feature Offering",
      description:
        "Feathery, defined brows that stay perfectly styled for weeks. Custom shaping and gentle tinting suited to your facial symmetry.",
      image: "/images/lashes_brows.png",
      features: [
        "Keratin Brow Lamination",
        "Precision Waxing & Threading",
        "Custom Tinting & Henna",
        "Lasts up to 6-8 weeks",
      ],
      duration: "45 - 60 mins",
      price: "From ₹999",
    },
    {
      id: "lashes",
      category: "lashes",
      isFeatured: false,
      title: "Lash Extensions & Lash Lift",
      tag: "Popular",
      description:
        "Weightless Russian volume lashes and dramatic lash lifts. Soft, natural to glam extensions applied with medical-grade hypoallergenic adhesive.",
      image: "/images/lashes_brows.png",
      features: [
        "Classic & Russian Volume Lashes",
        "Keratin Lash Lift & Tint",
        "Zero Damage Guarantee",
        "Custom Curl & Length Selection",
      ],
      duration: "60 - 90 mins",
      price: "From ₹1,499",
    },
    {
      id: "pmu",
      category: "pmu",
      isFeatured: false,
      title: "Permanent Makeup (PMU)",
      tag: "Luxury PMU",
      description:
        "Wake up ready every day with natural Ombre Powder Microblading and Lip Blush PMU performed by certified specialists.",
      image: "/images/nail_art_3d.png",
      features: [
        "Ombre Powder Microblading",
        "Natural Glossy Lip Blush",
        "Custom Pigment Matching",
        "Long-lasting 2+ Years",
      ],
      duration: "120 - 180 mins",
      price: "Price on Request",
    },
    {
      id: "academy",
      category: "academy",
      isFeatured: true,
      title: "Prishcious Academy Training",
      tag: "Career Masterclass",
      description:
        "Master the art of nail extensions, 3D art, and salon management under Isha's direct mentorship. Hands-on practical modules & certification.",
      image: "/images/academy_class.png",
      features: [
        "100% Practical Hands-on Training",
        "Beginner to Professional Tech Certificate",
        "Includes Professional Starter Kit",
        "Client Marketing & Business Guidance",
      ],
      duration: "7 - 15 Days Intensive",
      price: "Course Syllabus Available",
    },
  ];

  const getWhatsAppLink = (serviceName: string) => {
    return (
      "https://wa.me/918652748030?text=" +
      encodeURIComponent(`Hi Isha! I am interested in booking or inquiring about "${serviceName}" at Prishcious Nails.`)
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="services" className="py-24 bg-[#F7F1E7] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#C4703F] mb-3 bg-[#F7EFE8] px-4 py-1.5 rounded-full border border-[#C4703F]/20"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>OUR CORE SERVICE PILLARS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
            className="text-3xl sm:text-5xl font-serif font-bold text-[#1D1B18] leading-tight mb-4"
          >
            Crafted for Elegance, Built to <span className="text-[#C4703F] italic font-normal">Last</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
            className="text-base text-[#57524C] font-light"
          >
            Every service at Prishcious is performed with medical-grade hygiene, premium gel formulas, and our mandatory 7-Day Free Repair Guarantee.
          </motion.p>
        </div>

        {/* Services Grid with Stagger & Frosted Glass Badges */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {services.map((service) => {
            const isNails = service.id === "nail-extensions";
            const isAcademy = service.id === "academy";
            const colSpan = isNails || isAcademy ? "lg:col-span-6" : "lg:col-span-4";

            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className={`${colSpan} bg-white rounded-3xl overflow-hidden border border-[#D4AF7A]/30 luxury-card-shadow hover:luxury-card-shadow-hover transition-shadow duration-300 flex flex-col justify-between group relative`}
              >
                <div>
                  {/* Image Frame */}
                  <div className="relative h-56 sm:h-64 overflow-hidden bg-[#14110D]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105 filter brightness-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14110D]/70 via-transparent to-transparent" />

                    {/* Tag Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white bg-[#C4703F] px-3.5 py-1.5 rounded-full shadow-md">
                        {service.tag}
                      </span>
                    </div>

                    {/* Frosted Glass Duration & Price Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-white">
                      <div className="flex items-center gap-1.5 text-xs font-semibold glass-pill-dark px-3 py-1 rounded-full">
                        <Clock className="w-3.5 h-3.5 text-[#D4AF7A]" />
                        <span>{service.duration}</span>
                      </div>
                      <span className="text-xs font-serif font-bold text-[#D4AF7A] glass-pill-dark px-3 py-1 rounded-full">
                        {service.price}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1D1B18] mb-3 group-hover:text-[#C4703F] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#57524C] leading-relaxed mb-6 font-light">
                      {service.description}
                    </p>

                    {/* Feature List */}
                    <div className="space-y-2.5 mb-6">
                      {service.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2.5">
                          <div className="w-4 h-4 rounded-full bg-[#F7EFE8] flex items-center justify-center text-[#C4703F] shrink-0">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                          <span className="text-xs font-semibold text-[#1D1B18]">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card CTA Action */}
                <div className="p-6 sm:p-8 pt-0">
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    href={getWhatsAppLink(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C4703F] bg-[#F7EFE8] hover:bg-[#C4703F] hover:text-white py-3.5 rounded-2xl transition-colors duration-300 group/btn"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Inquire / Book on WhatsApp</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </motion.a>
                </div>

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
