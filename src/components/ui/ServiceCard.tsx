"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { itemVariants } from "@/styles/animations";

export interface ServiceCardProps {
  variant: "grid" | "alternating";
  theme?: "blue" | "emerald";
  title: string;
  subtitle?: string;
  description: string;
  icon: LucideIcon;
  tags?: string[]; // Pour la page Tech
  bullets?: string[]; // Pour la page Tance
  href?: string;
  isEven?: boolean; // Pour l'alternance de la page Tech
  id?: string; // Pour l'ancre de défilement
}

export default function ServiceCard({
  variant,
  theme = "blue",
  title,
  subtitle,
  description,
  icon: Icon,
  tags,
  bullets,
  href,
  isEven = true,
  id,
}: ServiceCardProps) {
  
  // ==========================================
  // VARIANTE 1 : GRILLE (Utilisée dans Tance)
  // ==========================================
  if (variant === "grid") {
    return (
      <motion.div 
        variants={itemVariants}
        className={cn(
          "glass-card rounded-2xl p-8 border border-white/5 transition-all duration-300 group flex flex-col h-full",
          theme === "emerald" 
            ? "hover:border-emerald-500/30 hover:-translate-y-2 hover:shadow-xl hover:shadow-emerald-900/20"
            : "hover:border-persys-blue/30 hover:-translate-y-2 hover:shadow-xl hover:shadow-persys-blue/20"
        )}
      >
        <div className={cn(
          "w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform",
          theme === "emerald" ? "bg-emerald-500/10" : "bg-persys-blue/10"
        )}>
          <Icon className={cn("w-7 h-7", theme === "emerald" ? "text-emerald-400" : "text-persys-blue")} />
        </div>
        
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">{description}</p>
        
        {bullets && bullets.length > 0 && (
          <ul className="flex flex-col gap-3 mt-auto pt-6 border-t border-white/5">
            {bullets.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                <CheckCircle2 className={cn("w-5 h-5 shrink-0 mt-0.5", theme === "emerald" ? "text-emerald-500" : "text-persys-blue")} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </motion.div>
    );
  }

  // ==========================================
  // VARIANTE 2 : ALTERNÉE (Utilisée dans Tech)
  // ==========================================
  return (
    <section id={id} className="scroll-mt-36">
      <motion.div 
        variants={itemVariants}
        className={cn(
          "flex flex-col gap-12 lg:gap-24 items-center",
          isEven ? "lg:flex-row" : "lg:flex-row-reverse"
        )}
      >
        {/* Côté Texte */}
        <div className="w-full lg:w-1/3 flex flex-col items-start">
          <div className="w-16 h-16 rounded-2xl bg-persys-blue/10 border border-persys-blue/20 flex items-center justify-center mb-6">
            <Icon className="w-8 h-8 text-persys-blue" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
          {subtitle && <h3 className="text-xl font-medium text-persys-blue mb-4">{subtitle}</h3>}
          <p className="text-slate-400 leading-relaxed mb-8">{description}</p>
          
          {href && (
            <Link 
              href={href}
              className="group inline-flex items-center gap-2 text-sm font-medium text-white hover:text-persys-blue transition-colors"
            >
              En savoir plus
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>

        {/* Côté Carte (Tags) */}
        <div className="w-full lg:w-2/3">
          <div className="glass-card rounded-3xl p-8 lg:p-12 border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-persys-blue/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-6">Technologies & Standards</h4>
            <div className="flex flex-wrap gap-3">
              {tags?.map((tag) => (
                <span 
                  key={tag}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium cursor-default transition-all duration-300",
                    "bg-slate-800/50 text-slate-300 border border-slate-700/50",
                    "hover:-translate-y-1 hover:scale-105 hover:bg-persys-blue/20 hover:text-white hover:border-persys-blue/50"
                  )}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}