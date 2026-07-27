"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { MessageCircle, Sparkles, Calendar, User, ShieldCheck, Check } from "lucide-react";

export default function BookingSection() {
  const [selectedService, setSelectedService] = useState<string>("Nail Extensions & Custom 3D Art");
  const [clientName, setClientName] = useState<string>("");
  const [preferredDate, setPreferredDate] = useState<string>("");
  const [preferredTime, setPreferredTime] = useState<string>("Morning (11 AM - 2 PM)");
  const [notes] = useState<string>("");

  const servicesList = [
    "Nail Extensions & Custom 3D Art",
    "Temporary Extensions & Art",
    "Keratin Brow Lamination & Shaping",
    "Russian Volume Lash Extensions",
    "PMU Microblading / Lip Blush",
    "Prishcious Academy Masterclass",
  ];

  const timesList = [
    "Morning (11 AM - 2 PM)",
    "Afternoon (2 PM - 5 PM)",
    "Evening (5 PM - 8 PM)",
  ];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();

    try {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#C4703F", "#D4AF37", "#FAF6F0"],
      });
    } catch {
      // fallback
    }

    const nameText = clientName ? `Name: ${clientName}\n` : "";
    const dateText = preferredDate ? `Preferred Date: ${preferredDate}\n` : "";
    const notesText = notes ? `Notes: ${notes}\n` : "";

    const message = `Hi Isha! I would like to book an appointment at Prishcious Nails & Academy Ghatkopar East.\n\n${nameText}Service: ${selectedService}\n${dateText}Preferred Time: ${preferredTime}\n${notesText}\nPlease confirm availability!`;

    const whatsappUrl = `https://wa.me/918652748030?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="contact" className="py-24 bg-[#F3ECE1] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Direct Call-Out & Perks */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C4703F] mb-3 bg-[#FAF6F0] px-4 py-1.5 rounded-full border border-[#E8DCCB]">
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Instant WhatsApp Booking</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1D1B18] leading-tight mb-6">
              Reserve Your <span className="text-[#C4703F] italic font-normal">Boutique Session</span>
            </h2>

            <p className="text-base text-[#57524C] leading-relaxed mb-8">
              Because we operate strictly by appointment to guarantee 100% focused attention, reserving your slot on WhatsApp takes less than 30 seconds.
            </p>

            {/* Perks Cards */}
            <div className="space-y-4 mb-8">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-[#E8DCCB] luxury-card-shadow cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F7EFE8] text-[#C4703F] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1D1B18]">7-Day Free Repair Guarantee</h4>
                  <p className="text-xs text-[#57524C]">Zero worries, total piece of mind</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-[#E8DCCB] luxury-card-shadow cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F7EFE8] text-[#C4703F] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1D1B18]">Complimentary Foot Massage Perk</h4>
                  <p className="text-xs text-[#57524C]">Relax while Isha works her nail magic</p>
                </div>
              </motion.div>
            </div>

            <div className="p-5 rounded-2xl bg-[#C4703F]/10 border border-[#C4703F]/30 text-xs text-[#1D1B18]">
              <strong className="font-bold text-[#C4703F]">Location Note:</strong> Located on 6th Floor (Suite 601), Shubham Avenue Commercial Building, Pant Nagar, Ghatkopar East (Inside Odeon Cold Drink House building).
            </div>
          </motion.div>

          {/* Right Column: Interactive Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] as const }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleBooking}
              className="bg-white p-8 sm:p-10 rounded-3xl border border-[#E8DCCB] luxury-card-shadow space-y-6"
            >
              <h3 className="text-2xl font-serif font-bold text-[#1D1B18] mb-2">
                Custom Appointment Builder
              </h3>
              <p className="text-xs text-[#57524C] mb-6">
                Select your preferences below to generate an instant pre-formatted WhatsApp message directly to Isha.
              </p>

              {/* Service Choice */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1D1B18] mb-3">
                  Select Service
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {servicesList.map((svc) => (
                    <motion.button
                      type="button"
                      key={svc}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      onClick={() => setSelectedService(svc)}
                      className={`text-xs font-semibold p-3.5 rounded-xl text-left border transition-colors flex items-center justify-between ${
                        selectedService === svc
                          ? "bg-[#C4703F] text-white border-[#C4703F] shadow-sm"
                          : "bg-[#FAF6F0] text-[#57524C] border-[#E8DCCB] hover:border-[#C4703F]"
                      }`}
                    >
                      <span>{svc}</span>
                      {selectedService === svc && <Check className="w-4 h-4 shrink-0 stroke-[3]" />}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Inputs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1D1B18] mb-2">
                    Your Name (Optional)
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#57524C]" />
                    <input
                      type="text"
                      placeholder="e.g. Ananya Sharma"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full text-xs font-medium pl-10 pr-4 py-3 rounded-xl border border-[#E8DCCB] bg-[#FAF6F0] focus:outline-none focus:border-[#C4703F]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1D1B18] mb-2">
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#57524C]" />
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full text-xs font-medium pl-10 pr-4 py-3 rounded-xl border border-[#E8DCCB] bg-[#FAF6F0] focus:outline-none focus:border-[#C4703F]"
                    />
                  </div>
                </div>
              </div>

              {/* Preferred Time */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1D1B18] mb-2">
                  Preferred Time Slot
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {timesList.map((time) => (
                    <motion.button
                      type="button"
                      key={time}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      onClick={() => setPreferredTime(time)}
                      className={`text-[11px] font-semibold py-2.5 px-2 rounded-xl text-center border transition-colors ${
                        preferredTime === time
                          ? "bg-[#1D1B18] text-white border-[#1D1B18]"
                          : "bg-[#FAF6F0] text-[#57524C] border-[#E8DCCB]"
                      }`}
                    >
                      {time}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Submit Button with Spring Physics */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="w-full flex items-center justify-center gap-3 text-base font-bold text-white bg-[#C4703F] hover:bg-[#A6562A] py-4 rounded-2xl shadow-lg transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Confirm & Send on WhatsApp</span>
              </motion.button>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
