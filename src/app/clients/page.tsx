"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  ArrowRight, Quote, HeartPulse, Factory, Briefcase, PlusCircle, LucideIcon 
} from "lucide-react";
import { CLIENTS_HERO, CLIENT_TYPES, TESTIMONIALS } from "@/constants/clients";
// Imports centralisés
import { containerVariants, itemVariants, scaleInVariants } from "@/styles/animations";
import { cn } from "@/lib/utils";


const IconMap: Record<string, LucideIcon> = {
  HeartPulse, Factory, Briefcase
};

export default function ClientsPage() {
  return (
    <div className="w-full flex flex-col pb-32">
      
      {/* 1. SECTION HERO */}
      <section className="relative w-full pt-32 pb-16 px-6 lg:px-8 flex flex-col items-center text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-persys-blue/10 blur-[100px] rounded-full pointer-events-none" />
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-3xl mx-auto flex flex-col items-center"
        >
          <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6">
            {CLIENTS_HERO.title}
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-400 leading-relaxed mb-10">
            {CLIENTS_HERO.subtitle}
          </motion.p>
        </motion.div>
      </section>

      {/* 2. COMPOSANT CLIENT SHOWCASE */}
      <section className="max-w-5xl mx-auto px-6 lg:px-8 w-full mb-32">
        <motion.div 
          variants={scaleInVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }} // Conserver un léger délai spécifique pour le showcase
          className="relative group block"
        >
          <div className="absolute inset-0 bg-persys-blue/20 blur-xl rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className={cn(
            "relative flex flex-col items-center justify-center p-12 md:p-20 rounded-3xl text-center transition-all duration-500",
            "border-2 border-dashed border-slate-700/80 bg-slate-900/40 backdrop-blur-sm",
            "group-hover:border-persys-blue/50 group-hover:bg-slate-900/60"
          )}>
            
            <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mb-6 group-hover:bg-persys-blue/20 transition-colors duration-500">
              <PlusCircle className="w-8 h-8 text-slate-500 group-hover:text-persys-blue transition-colors duration-500" />
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              {CLIENTS_HERO.placeholderTitle}
            </h2>
            
            <p className="text-slate-400 text-lg max-w-2xl leading-relaxed mb-8">
              {CLIENTS_HERO.placeholderSubtitle}
            </p>

            <Link 
              href="/contact"
              className={cn(
                "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors duration-300",
                "bg-white/5 hover:bg-persys-blue text-white border border-white/10 hover:border-persys-blue"
              )}
            >
              Devenir partenaire
              <ArrowRight className="w-4 h-4" />
            </Link>

          </div>
        </motion.div>
      </section>

      {/* 3. TYPOLOGIE DE CLIENTS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 w-full mb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Typologie de structures accompagnées</h2>
          <p className="text-slate-400">Une expertise transverse adaptée aux exigences de chaque secteur.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {CLIENT_TYPES.map((type) => {
            const IconComponent = IconMap[type.icon] || Briefcase;
            return (
              <motion.div 
                key={type.id}
                variants={itemVariants}
                className="glass-card rounded-2xl p-8 border border-white/5 hover:border-persys-blue/30 transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-persys-blue/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <IconComponent className="w-6 h-6 text-persys-blue" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{type.category}</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{type.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* 4. TÉMOIGNAGES */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="glass-card rounded-2xl p-8 md:p-10 border border-white/5 relative"
            >
              <Quote className="absolute top-8 right-8 w-10 h-10 text-persys-blue/20 rotate-180" />
              
              <p className="text-lg text-slate-300 leading-relaxed mb-8 relative z-10 italic">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 font-bold border border-slate-700">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-sm text-persys-blue font-medium">{testimonial.role} <span className="text-slate-500 font-normal">chez</span> {testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

    </div>
  );
}