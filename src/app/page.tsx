"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import AboutStory from "@/components/AboutStory";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import ArtistSpotlight from "@/components/ArtistSpotlight";
import AcademySection from "@/components/AcademySection";
import Testimonials from "@/components/Testimonials";
import BookingSection from "@/components/BookingSection";
import ContactMap from "@/components/ContactMap";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#1D1B18] selection:bg-[#C4703F] selection:text-white">
      {/* Dynamic Header & Navigation */}
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* Trust & Guarantee Bar */}
      <TrustBar />

      {/* About Isha & Prishcious Story */}
      <AboutStory />

      {/* Core Service Offerings (5 Pillars) */}
      <ServicesSection />

      {/* Visual Work Gallery & Lightbox */}
      <GallerySection />

      {/* Artist Spotlight: Meet Isha */}
      <ArtistSpotlight />

      {/* Prishcious Academy (Professional Masterclasses) */}
      <AcademySection />

      {/* Testimonials & Google Reviews */}
      <Testimonials />

      {/* Custom Booking & WhatsApp Estimator */}
      <BookingSection />

      {/* Location Map & Contact Details */}
      <ContactMap />

      {/* Footer */}
      <Footer />
    </main>
  );
}
