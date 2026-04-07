import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageWrapper from "@/components/layout/PageWrapper";
import ScrollToTop from "@/components/ui/ScrollToTop";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Persys Solutions | Expertise IT & Gouvernance",
  description: "Nous concevons, maintenons et pilotons vos infrastructures IT avec une vision d'expert.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${inter.variable} scroll-smooth`}>
      <body className="flex min-h-screen flex-col bg-persys-dark text-slate-200 antialiased selection:bg-persys-blue/30 selection:text-white">
        <Navbar />
        
        <main className="flex-grow flex flex-col pt-20">
          {/* Activation du Wrapper d'animation de page */}
          <PageWrapper>
            {children}
          </PageWrapper>
        </main>

        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}