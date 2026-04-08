"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, CLIENT_SPACE_OPTIONS } from "@/constants/navigation";
import ClientDropdown from "@/components/ui/ClientDropdown";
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
        <Link href="/" className="flex items-center gap-3 group">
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
            
            return link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-300 px-3 py-2"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium transition-colors duration-300"
              >
                <span className={isActive ? "text-white" : "text-slate-400 hover:text-white"}>
                  {link.label}
                </span>
                
                {isActive && (
                  <motion.div
                    layoutId="navbar-active-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-persys-blue rounded-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}

          {/* Intégration du composant Dropdown */}
          <ClientDropdown />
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
                  "text-sm font-medium px-4 py-3 rounded-lg transition-colors",
                  isActive ? "bg-persys-blue/10 text-persys-blue" : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                )}
              >
                {link.label}
              </Link>
            )
          })}
          <div className="h-px bg-slate-800 w-full my-2"></div>
          <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2 px-4">Espace Client</div>
          {CLIENT_SPACE_OPTIONS.map((option) => (
            <a
              key={option.label}
              href={option.href}
              className="text-sm font-medium text-blue-400 hover:text-blue-300 px-4 py-3"
            >
              {option.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}