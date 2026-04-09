import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/ui/ScrollToTop";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-inter",
  display: 'swap',
});

const siteUrl = "https://www.persys.fr";

export const metadata: Metadata = {
  title: {
    default: "Persys Solutions | Expertise Infrastructure, Cloud & Sécurité",
    template: "%s | Persys Solutions"
  },
  description: "Persys Solutions apporte des solutions IT de niveau 'Enterprise' aux TPE/PME. Architecture SI robuste, virtualisation, cloud hybride et cybersécurité.",
  keywords: ["Persys Solutions", "Architecture SI", "Infrastructure Cloud", "Sécurité Informatique PME", "Proxmox expert", "pfSense deployment", "Audit SI"],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Persys Solutions | Partenaire IT de proximité pour PME",
    description: "L'informatique stratégique et robuste pour les entreprises en croissance.",
    url: siteUrl,
    siteName: "Persys Solutions",
    images: [
      {
        url: `${siteUrl}/persys-logo.png`, 
        width: 1200,
        height: 630,
        alt: "Persys Solutions - Architecture SI",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Persys Solutions | Expertise IT & Gouvernance",
    description: "Des infrastructures de niveau Enterprise accessibles aux PME.",
    images: [`${siteUrl}/persys-logo.png`],
  },
  icons: {
    icon: "/persys-logo.png", // Corrigé : utilise votre logo au lieu de profile-icon
    apple: "/persys-logo.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html 
      lang="fr" 
      className={`${inter.variable} scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-screen flex-col bg-[#0f172a] text-slate-200 antialiased selection:bg-cyan-500/30 selection:text-white">
        {/* Navbar fixe en haut */}
        <Navbar />
        
        {/* Main avec padding-top pour ne pas être caché par la Navbar fixe */}
        <main className="flex-grow flex flex-col pt-24">
          {children}
        </main>

        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}