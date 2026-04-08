"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, FileText, LifeBuoy } from "lucide-react";
import { CLIENT_SPACE_OPTIONS } from "@/constants/navigation";
import { cn } from "@/lib/utils";

// Mapping pour associer le nom de l'icône en texte (venant de la constante) au composant Lucide
const IconMap: Record<string, React.ElementType> = { 
  FileText, 
  LifeBuoy 
};

export default function ClientDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative ml-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        onBlur={() => setTimeout(() => setIsOpen(false), 200)}
        className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-200 bg-slate-800/50 border border-slate-700/50 rounded-lg hover:bg-slate-700 transition-colors"
      >
        Espace Client
        <ChevronDown className={cn("w-4 h-4 transition-transform duration-300", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-3 w-72 bg-slate-950/95 backdrop-blur-xl border border-slate-800 rounded-xl shadow-2xl shadow-black/50 overflow-hidden py-2 z-50"
          >
            {CLIENT_SPACE_OPTIONS.map((option) => {
              const IconComponent = IconMap[option.icon];
              return (
                <a
                  key={option.label}
                  href={option.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 px-4 py-3 hover:bg-slate-800/60 transition-colors group"
                >
                  {IconComponent && (
                    <IconComponent className="w-5 h-5 text-persys-blue mt-0.5 shrink-0 group-hover:scale-110 transition-transform" />
                  )}
                  <div>
                    <div className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                      {option.label}
                    </div>
                    <div className="text-xs text-slate-400 mt-1">
                      {option.description}
                    </div>
                  </div>
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}