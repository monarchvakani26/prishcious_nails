"use client";

import React from "react";
import Logo from "./Logo";
import { ArrowUp, Phone, MessageCircle, MapPin } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappUrl =
    "https://wa.me/918652748030?text=" +
    encodeURIComponent("Hi Isha! I am visiting prishcious.com and would like to book an appointment.");

  return (
    <footer className="bg-[#14110D] text-white pt-16 pb-12 border-t border-[#D4AF7A]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand & Mission */}
          <div className="md:col-span-5 space-y-4">
            <Logo size="lg" isDarkTheme={true} />
            <p className="text-xs text-white/70 leading-relaxed max-w-sm font-light">
              Ghatkopar’s premier boutique nail studio & professional academy. Founded by Isha, dedicated to custom 3D nail art, brow lamination, lashes, PMU & practical student masterclasses.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF7A] glass-pill-dark px-4 py-1.5 rounded-full border border-[#D4AF7A]/30">
              <span>✨ 7 Days Free Repair on All Services</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C4703F]">EXPLORE STUDIO</h4>
            <ul className="space-y-2 text-xs text-white/70 font-light">
              <li><a href="#services" className="hover:text-[#D4AF7A] transition-colors">Nail Extensions & Art</a></li>
              <li><a href="#services" className="hover:text-[#D4AF7A] transition-colors">Brow & Lash Lamination</a></li>
              <li><a href="#services" className="hover:text-[#D4AF7A] transition-colors">Permanent Makeup (PMU)</a></li>
              <li><a href="#academy" className="hover:text-[#D4AF7A] transition-colors">Prishcious Academy Courses</a></li>
              <li><a href="#gallery" className="hover:text-[#D4AF7A] transition-colors">Our Work Portfolio</a></li>
              <li><a href="#reviews" className="hover:text-[#D4AF7A] transition-colors">Google Client Reviews</a></li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C4703F]">CONNECT & VISIT</h4>
            <div className="text-xs text-white/70 space-y-2 font-light">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF7A]" />
                <span>601 Shubham Avenue, Pant Nagar, Ghatkopar East</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D4AF7A]" />
                <a href="tel:08652748030" className="hover:underline">086527 48030</a>
              </p>
              <p className="flex items-center gap-2">
                <svg className="w-3.5 h-3.5 fill-none stroke-[#D4AF7A] stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                <a href="https://www.instagram.com/prishcious_nails/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  @prishcious_nails
                </a>
              </p>
            </div>

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-white bg-[#C4703F] hover:bg-[#A6562A] px-5 py-2.5 rounded-full transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Booking</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/50 text-center sm:text-left font-light">
            © {new Date().getFullYear()} Prishcious Nails & Academy. All Rights Reserved. Designed for Client Pitch.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-semibold text-white/80 hover:text-white bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-[#D4AF7A]/30 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#D4AF7A]" />
          </button>
        </div>

      </div>
    </footer>
  );
}
