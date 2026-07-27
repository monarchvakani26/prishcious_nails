"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ExternalLink, Navigation } from "lucide-react";

export default function ContactMap() {
  const mapEmbedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.197825008587!2d72.9069503!3d19.0770333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c62555555555%3A0x123456789abcdef!2sShubham%20Avenue%20Commercial%20Building%2C%20Pant%20Nagar%2C%20Ghatkopar%20East%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin";

  const googleMapsDirectionsUrl =
    "https://maps.google.com/?q=" +
    encodeURIComponent("Prishcious Nails & Academy 6th floor 601 Shubham avenue commercial building Pant Nagar Ghatkopar East Mumbai");

  return (
    <section className="py-24 bg-[#FAF6F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C4703F] mb-3 bg-[#F7EFE8] px-4 py-1.5 rounded-full">
            <MapPin className="w-3.5 h-3.5" />
            <span>Studio Location & Contact</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1D1B18] leading-tight mb-4">
            Visit Our Ghatkopar <span className="text-[#C4703F] italic font-normal">Sanctuary</span>
          </h2>
          <p className="text-base text-[#57524C]">
            Located on the 6th Floor of Shubham Avenue in Pant Nagar, Ghatkopar East. Easily accessible by local train and metro.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Contact Card Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            <div className="bg-white p-8 rounded-3xl border border-[#E8DCCB] luxury-card-shadow space-y-6">
              
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-[#F7EFE8] text-[#C4703F] flex items-center justify-center shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1D1B18] mb-1">Studio Address</h4>
                  <p className="text-xs text-[#57524C] leading-relaxed">
                    6th Floor, Suite 601, Shubham Avenue Commercial Building, 21, Pant Nagar, Ghatkopar East, Mumbai, Maharashtra 400075
                  </p>
                  <p className="text-[11px] font-semibold text-[#C4703F] mt-1">
                    (Inside Odeon Cold Drink House building)
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4 pt-4 border-t border-[#E8DCCB]/60">
                <div className="w-10 h-10 rounded-2xl bg-[#F7EFE8] text-[#C4703F] flex items-center justify-center shrink-0 mt-1">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1D1B18] mb-1">Call / Appointments</h4>
                  <a
                    href="tel:08652748030"
                    className="text-base font-bold text-[#C4703F] hover:underline"
                  >
                    086527 48030
                  </a>
                  <p className="text-xs text-[#57524C] mt-0.5">By-appointment only to avoid wait times</p>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start gap-4 pt-4 border-t border-[#E8DCCB]/60">
                <div className="w-10 h-10 rounded-2xl bg-[#F7EFE8] text-[#C4703F] flex items-center justify-center shrink-0 mt-1">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1D1B18] mb-1">Studio Hours</h4>
                  <p className="text-xs font-semibold text-[#1D1B18]">Open Daily: 10:00 AM – 10:00 PM</p>
                  <p className="text-[11px] text-[#57524C] mt-0.5">Late evening slots available on request</p>
                </div>
              </div>

              {/* Instagram Handle */}
              <div className="flex items-start gap-4 pt-4 border-t border-[#E8DCCB]/60">
                <div className="w-10 h-10 rounded-2xl bg-[#F7EFE8] text-[#C4703F] flex items-center justify-center shrink-0 mt-1">
                  <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1D1B18] mb-1">Instagram Community</h4>
                  <a
                    href="https://www.instagram.com/prishcious_nails/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#C4703F] hover:underline flex items-center gap-1"
                  >
                    <span>@prishcious_nails</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <p className="text-[11px] text-[#57524C] mt-0.5">1,722 Followers · 239 Posts</p>
                </div>
              </div>

            </div>

            {/* Google Directions Button */}
            <a
              href={googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 text-sm font-bold text-white bg-[#1D1B18] hover:bg-black py-4 rounded-2xl shadow-md transition-all"
            >
              <Navigation className="w-4 h-4 text-[#C4703F]" />
              <span>Get Google Maps Directions</span>
            </a>

          </div>

          {/* Right Column: Embedded Map Card */}
          <div className="lg:col-span-7 bg-white rounded-3xl overflow-hidden border border-[#E8DCCB] luxury-card-shadow relative min-h-[380px] lg:min-h-full">
            <iframe
              title="Prishcious Nails & Academy Location Map Ghatkopar East"
              src={mapEmbedUrl}
              className="w-full h-full min-h-[380px] border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
