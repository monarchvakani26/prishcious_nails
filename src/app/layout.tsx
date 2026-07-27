import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prishcious Nails & Academy | Luxury Studio & Masterclasses Ghatkopar East, Mumbai",
  description: "Premier Nail Salon, Brow & Lash Extensions, PMU & Professional Nail Academy by Isha in Ghatkopar East, Mumbai. 4.6★ (162 Google Reviews) | 7-Day Free Repair Guarantee.",
  keywords: ["Nail Salon Ghatkopar East", "Prishcious Nails", "Nail Extensions Mumbai", "Nail Art Academy Ghatkopar", "Lash Extensions Ghatkopar", "PMU Microblading Mumbai"],
  openGraph: {
    title: "Prishcious Nails & Academy — Luxury Studio in Ghatkopar East",
    description: "Boutique Nail Salon, Lashes, PMU & Professional Nail Tech Academy in Ghatkopar East, Mumbai. Book via WhatsApp.",
    url: "https://prishcious.com",
    siteName: "Prishcious Nails & Academy",
    images: [
      {
        url: "/images/hero_nail_art.png",
        width: 1200,
        height: 630,
        alt: "Prishcious Nails & Academy Luxury Nail Art",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakartaSans.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#FAF6F0] text-[#1D1B18] selection:bg-[#C4703F] selection:text-white">
        {children}
      </body>
    </html>
  );
}
