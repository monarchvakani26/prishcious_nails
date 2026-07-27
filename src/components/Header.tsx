"use client";

import React, { useState, useEffect } from "react";
import Logo from "./Logo";
import { Phone, MessageCircle, Menu, X, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Our Work", href: "#gallery" },
    { name: "Meet Isha", href: "#isha" },
    { name: "Academy", href: "#academy" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  const whatsappUrl =
    "https://wa.me/918652748030?text=" +
    encodeURIComponent("Hi Isha! I'd like to book an appointment at Prishcious Nails & Academy.");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "frosted-glass-nav py-3 shadow-2xl"
          : "bg-gradient-to-b from-[#14110D]/90 via-[#14110D]/40 to-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center">
          <Logo size="md" isDarkTheme={true} />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-widest text-white/90 hover:text-[#D4AF7A] transition-colors relative py-1 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C4703F] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            href="tel:08652748030"
            className="flex items-center gap-2 text-xs font-semibold text-white/90 hover:text-[#D4AF7A] px-4 py-2 rounded-full border border-[#D4AF7A]/30 hover:border-[#D4AF7A] transition-all bg-white/5 backdrop-blur-md"
          >
            <Phone className="w-3.5 h-3.5 text-[#D4AF7A]" />
            <span>086527 48030</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05, y: -1 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs font-bold text-white bg-[#C4703F] hover:bg-[#A6562A] px-5 py-2.5 rounded-full shadow-lg hover:shadow-[0_0_20px_rgba(196,112,63,0.4)] transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Book Appointment</span>
          </motion.a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-[#D4AF7A]" /> : <Menu className="w-6 h-6 text-white" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#14110D] border-b border-[#D4AF7A]/20 px-6 py-6 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-xs text-[#D4AF7A] font-semibold tracking-wide bg-white/5 px-3 py-1.5 rounded-full w-max border border-[#D4AF7A]/20">
                <MapPin className="w-3.5 h-3.5" />
                <span>Ghatkopar East, Mumbai</span>
              </div>

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-serif font-medium text-white hover:text-[#D4AF7A] py-2 border-b border-white/10 transition-colors"
                >
                  {link.name}
                </a>
              ))}

              <div className="pt-3 flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 text-sm font-bold text-white bg-[#C4703F] active:bg-[#A6562A] py-3.5 rounded-xl shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book via WhatsApp</span>
                </a>

                <a
                  href="tel:08652748030"
                  className="flex items-center justify-center gap-2 text-xs font-semibold text-white border border-[#D4AF7A]/30 py-3 rounded-xl bg-white/5"
                >
                  <Phone className="w-4 h-4 text-[#D4AF7A]" />
                  <span>Call 086527 48030</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
