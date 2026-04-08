"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { containerVariants, itemVariants } from "@/styles/animations";

export interface TimelineStep {
  number?: string | number; // <--- Rendu optionnel avec le '?'
  title: string;
  description: string;
}

interface TimelineProps {
  layout: "vertical" | "horizontal";
  theme?: "blue" | "emerald";
  steps: TimelineStep[];
}

export default function Timeline({ layout, theme = "blue", steps }: TimelineProps) {
  
  // ==========================================
  // LAYOUT HORIZONTAL (Utilisé dans Tance)
  // ==========================================
  if (layout === "horizontal") {
    return (
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-4 gap-8 relative"
      >
        <div className="hidden md:block absolute top-6 left-10 right-10 h-0.5 bg-slate-800" />
        
        {steps.map((step, idx) => (
          <motion.div 
            key={idx}
            variants={itemVariants}
            className="relative flex flex-col items-center text-center"
          >
            <div className={cn(
              "w-12 h-12 rounded-full bg-persys-dark border-4 flex items-center justify-center font-bold z-10 mb-6",
              theme === "emerald" ? "border-emerald-500/30 text-emerald-400" : "border-persys-blue/30 text-persys-blue"
            )}>
              {/* Si 'number' n'existe pas, on affiche l'index + 1 */}
              {step.number || idx + 1}
            </div>
            <h3 className="text-lg font-bold text-slate-100 mb-3">{step.title}</h3>
            <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
          </motion.div>
        ))}
      </motion.div>
    );
  }

  // ==========================================
  // LAYOUT VERTICAL (Utilisé dans Tech)
  // ==========================================
  return (
    <div className="relative border-l border-slate-800 ml-4 md:ml-0 md:pl-0">
      {steps.map((step, idx) => {
        // Formatage automatique en "01", "02" si le numéro n'est pas fourni
        const displayNumber = step.number || String(idx + 1).padStart(2, '0');

        return (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="mb-12 ml-8 md:ml-12 relative"
          >
            <div className={cn(
              "absolute -left-[41px] md:-left-[57px] top-1 w-6 h-6 rounded-full bg-persys-dark border-4",
              theme === "emerald" ? "border-emerald-500" : "border-persys-blue"
            )} />
            <div className={cn(
              "font-bold text-sm mb-1",
              theme === "emerald" ? "text-emerald-400" : "text-persys-blue"
            )}>
              Étape {displayNumber}
            </div>
            <h3 className="text-xl font-bold text-slate-100 mb-2">{step.title}</h3>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">{step.description}</p>
          </motion.div>
        );
      })}
    </div>
  );
}