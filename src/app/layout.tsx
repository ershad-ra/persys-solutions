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
});

const siteUrl = "https://www.persys.fr";

export const metadata: Metadata = {
  title: {
    default: "Ershad RAMEZANI | Ingénieur Systèmes, Réseaux & Cloud",
    template: "%s | Persys Solutions"
  },
  description: "Expert en architecture infrastructure, virtualisation, cloud et cybersécurité. Persys Solutions accompagne les TPE/PME vers une informatique robuste et stratégique.",
  keywords: ["Ershad Ramezani", "Persys Solutions", "Ingénieur Systèmes", "Cloud", "Réseaux", "Cybersécurité", "Audit SI", "DSI temps partagé"],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Ershad RAMEZANI | Ingénieur Systèmes, Réseaux & Cloud",
    description: "Expertise IT & Gouvernance pour les TPE/PME.",
    url: siteUrl,
    siteName: "Persys Solutions",
    images: [
      {
        url: `${siteUrl}/social-preview.jpg`,
        width: 1200,
        height: 630,
        alt: "Persys Solutions Social Preview",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ershad RAMEZANI | Ingénieur Systèmes, Réseaux & Cloud",
    description: "Expertise IT & Gouvernance pour les TPE/PME.",
    images: [`${siteUrl}/social-preview.jpg`],
  },
  icons: {
    icon: "/profile-icon.png",
    apple: "/profile-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html 
      lang="fr" 
      className={`${inter.variable} scroll-smooth`}
      data-scroll-behavior="smooth" 
    >
      <body className="flex min-h-screen flex-col bg-persys-dark text-slate-200 antialiased selection:bg-persys-blue/30 selection:text-white">
        <Navbar />
        
        <main className="flex-grow flex flex-col pt-20">
          {children}
        </main>

        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}