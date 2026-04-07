"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, FileText, LifeBuoy } from "lucide-react";
import { NAV_LINKS, CLIENT_SPACE_OPTIONS } from "@/constants/navigation";
import { cn } from "@/lib/utils"; // Import de l'utilitaire

const IconMap = { FileText, LifeBuoy };

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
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
        {/* Logo à gauche */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
            PS
          </div>
          <span className="text-lg font-semibold tracking-tight text-slate-100 group-hover:text-white transition-colors">
            Persys Solutions
          </span>
        </Link>

        {/* Navigation Desktop */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-slate-400 hover:text-white transition-colors duration-300"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-300 ${
                  isActive ? "text-blue-400" : "text-slate-400 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          {/* Dropdown Espace Client */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              onBlur={() => setTimeout(() => setIsDropdownOpen(false), 200)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-200 bg-slate-800/50 border border-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors"
            >
              Espace Client
              <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Menu Dropdown */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-slate-950/90 backdrop-blur-md border border-slate-800/80 rounded-xl shadow-xl overflow-hidden py-2">
                {CLIENT_SPACE_OPTIONS.map((option) => {
                  const IconComponent = IconMap[option.icon];
                  return (
                    <a
                      key={option.label}
                      href={option.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 px-4 py-3 hover:bg-slate-800/50 transition-colors"
                    >
                      <IconComponent className="w-5 h-5 text-blue-400 mt-0.5 shrink-0" />
                      <div>
                        <div className="text-sm font-semibold text-slate-200">{option.label}</div>
                        <div className="text-xs text-slate-400 mt-1">{option.description}</div>
                      </div>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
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
        <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 py-4 px-6 flex flex-col gap-4 shadow-xl">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-300 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <div className="h-px bg-slate-800 w-full my-2"></div>
          <div className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Espace Client</div>
          {CLIENT_SPACE_OPTIONS.map((option) => (
            <a
              key={option.label}
              href={option.href}
              className="text-sm font-medium text-blue-400 hover:text-blue-300"
            >
              {option.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}