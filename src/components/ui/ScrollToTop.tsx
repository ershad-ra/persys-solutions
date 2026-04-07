"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { scaleInVariants } from "@/styles/animations"; 

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  // Gérer l'apparition du bouton au scroll
  useEffect(() => {
    const toggleVisibility = () => {
      // On affiche le bouton si on a scrollé de plus de 400px
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Fonction pour remonter en haut de manière fluide
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          variants={scaleInVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          whileHover={{ y: -5 }}
          onClick={scrollToTop}
          aria-label="Retour en haut de page"
          className={cn(
            "fixed bottom-8 right-8 z-50 p-3 rounded-full shadow-lg cursor-pointer transition-colors",
            "bg-slate-800/50 backdrop-blur-md border border-slate-700/50",
            "text-slate-300 hover:text-white hover:bg-slate-700"
          )}
        >
          <ChevronUp className="w-6 h-6" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}