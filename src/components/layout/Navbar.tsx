"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react"; // Retrait de ExternalLink
import { NAV_LINKS } from "@/constants/navigation";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled 
          ? "h-16 py-1 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80" 
          : "h-20 py-3 bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-full flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="relative w-40 h-15 overflow-hidden">
            <Image 
              src="/logo-persys.png" 
              alt="Persys Solutions Logo" 
              fill 
              className="object-contain"
              sizes="200px"
              priority
            />
          </div>
        </Link>

        {/* Navigation Desktop */}
        <nav className="hidden md:flex items-center gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            
            return (
              <Link
                key={link.label}
                href={link.href}
                // Ajout de la classe 'group' pour déclencher la bulle au survol
                className="relative px-4 py-2 text-sm font-medium transition-colors duration-300 group"
              >
                <span className={isActive ? "text-white" : "text-slate-400 group-hover:text-white"}>
                  {link.label}
                </span>
                
                {/* Ligne active (si on est sur la page) */}
                {isActive && (
                  <motion.div
                    layoutId="navbar-active-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-persys-blue rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}

                {/* Bulle flottante (Tooltip) */}
                {link.description && (
                  <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-slate-800/95 backdrop-blur border border-slate-700/50 text-slate-300 text-[11px] uppercase tracking-wider rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-xl translate-y-1 group-hover:translate-y-0">
                    {link.description}
                  </div>
                )}
              </Link>
            );
          })}

          {/* Bouton Espace Client Direct */}
          <a
            href="https://erp.persys.fr/"
            // Suppression de target="_blank" et rel="noopener noreferrer"
            className="relative ml-4 flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-200 bg-slate-800/50 border border-slate-700/50 rounded-lg hover:bg-slate-700 hover:text-white transition-colors group"
          >
            Espace Client
            
            {/* Bulle flottante pour le bouton client */}
            <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-slate-800/95 backdrop-blur border border-slate-700/50 text-slate-300 text-[11px] uppercase tracking-wider rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-xl translate-y-1 group-hover:translate-y-0 z-50">
              Portail ERP et Support
            </div>
          </a>
        </nav>

        {/* Bouton Menu Mobile */}
        <button
          className="md:hidden p-2 text-slate-400 hover:text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 py-4 px-6 flex flex-col gap-2 shadow-xl">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex flex-col px-4 py-3 rounded-lg transition-colors",
                  isActive ? "bg-persys-blue/10" : "hover:bg-slate-800/50"
                )}
              >
                <span className={cn("text-sm font-medium", isActive ? "text-persys-blue" : "text-slate-200")}>
                  {link.label}
                </span>
                {/* Sur mobile, on affiche la description sous le label (le survol ne marche pas bien sur tactile) */}
                {link.description && (
                  <span className="text-xs text-slate-500 mt-0.5">
                    {link.description}
                  </span>
                )}
              </Link>
            )
          })}
          <div className="h-px bg-slate-800 w-full my-2"></div>
          
          {/* Bouton Espace Client Mobile */}
          <a
            href="https://erp.persys.fr/"
            className="flex items-center justify-center gap-2 text-sm font-medium text-white bg-persys-blue hover:bg-blue-600 px-4 py-3 mx-4 mb-2 rounded-lg transition-colors"
          >
            Espace Client
          </a>
        </div>
      )}
    </header>
  );
}