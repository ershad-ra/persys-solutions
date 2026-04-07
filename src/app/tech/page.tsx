"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Server, Network, Shield, Cloud, Monitor, ArrowRight, LucideIcon } from "lucide-react";
import { TECH_HERO, SOLUTIONS_LIST, METHODOLOGY } from "@/constants/tech";
// Imports centralisés
import { itemVariants, heroItemVariants, scaleInVariants } from "@/styles/animations";
import { cn } from "@/lib/utils";

const IconMap: Record<string, LucideIcon> = {
  Server, Network, Shield, Cloud, Monitor
};

export default function TechPage() {
  return (
    <div className="w-full flex flex-col pb-32">
      
      {/* 1. SECTION HERO */}
      <section className="relative w-full pt-32 pb-20 px-6 lg:px-8 flex flex-col items-center text-center overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-persys-blue/20 to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1 
            variants={heroItemVariants}
            initial="hidden"
            animate="visible"
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6"
          >
            {TECH_HERO.title}
          </motion.h1>
          <motion.p 
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed"
          >
            {TECH_HERO.subtitle}
          </motion.p>
        </div>
      </section>

      {/* 2. MENU DE NAVIGATION INTERNE (Sticky Sub-nav) */}
      <div className="sticky top-16 z-40 w-full bg-persys-dark/90 backdrop-blur-md border-y border-white/10 shadow-lg mb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ul className="flex items-center gap-8 overflow-x-auto no-scrollbar py-4 text-sm font-medium">
            {SOLUTIONS_LIST.map((solution) => (
              <li key={solution.id} className="whitespace-nowrap">
                <a 
                  href={`#${solution.id}`} 
                  className="text-slate-400 hover:text-persys-blue transition-colors duration-300"
                >
                  {solution.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3. SECTIONS D'EXPERTISE */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full flex flex-col gap-32">
        {SOLUTIONS_LIST.map((solution, idx) => {
          const IconComponent = IconMap[solution.icon] || Server;
          const isEven = idx % 2 === 0;

          return (
            <section key={solution.id} id={solution.id} className="scroll-mt-36">
              <motion.div 
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                // Utilisation de cn() pour l'alternance gauche/droite
                className={cn(
                  "flex flex-col gap-12 lg:gap-24 items-center",
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                )}
              >
                {/* Bloc Icône & Titre */}
                <div className="w-full lg:w-1/3 flex flex-col items-start">
                  <div className="w-16 h-16 rounded-2xl bg-persys-blue/10 border border-persys-blue/20 flex items-center justify-center mb-6">
                    <IconComponent className="w-8 h-8 text-persys-blue" />
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-2">{solution.title}</h2>
                  <h3 className="text-xl font-medium text-persys-blue mb-4">{solution.subtitle}</h3>
                  <p className="text-slate-400 leading-relaxed mb-8">{solution.description}</p>
                  
                  <Link 
                    href={solution.href}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-white hover:text-persys-blue transition-colors"
                  >
                    En savoir plus
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                {/* Bloc Badges / Glass-card */}
                <div className="w-full lg:w-2/3">
                  <div className="glass-card rounded-3xl p-8 lg:p-12 border border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-persys-blue/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                    
                    <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-6">Technologies & Standards</h4>
                    <div className="flex flex-wrap gap-3">
                      {solution.tags.map((tag) => (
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
        })}
      </div>

      {/* 4. SECTION MÉTHODOLOGIE */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 w-full mt-40">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Notre Méthodologie</h2>
          <p className="text-slate-400">Une approche rigoureuse pour garantir le succès de vos projets.</p>
        </div>

        <div className="relative border-l border-slate-800 ml-4 md:ml-0 md:pl-0">
          {METHODOLOGY.map((step, idx) => (
            <motion.div 
              key={step.number}
              // Pour la timeline horizontale venant de la gauche, on garde une animation inline spécifique au lieu du itemVariants vertical
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="mb-12 ml-8 md:ml-12 relative"
            >
              <div className="absolute -left-[41px] md:-left-[57px] top-1 w-6 h-6 rounded-full bg-persys-dark border-4 border-persys-blue" />
              <div className="text-persys-blue font-bold text-sm mb-1">Étape {step.number}</div>
              <h3 className="text-xl font-bold text-slate-100 mb-2">{step.title}</h3>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. CTA MASSIF */}
      <section className="max-w-5xl mx-auto px-6 lg:px-8 w-full mt-32">
        <motion.div 
          variants={scaleInVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-12 text-center border border-persys-blue/20 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-persys-blue/10 to-transparent opacity-50" />
          <h2 className="relative z-10 text-3xl md:text-4xl font-bold text-white mb-6">Besoin d'une architecture sur mesure ?</h2>
          <p className="relative z-10 text-lg text-slate-400 mb-8 max-w-2xl mx-auto">
            Discutons de vos enjeux techniques lors d'un diagnostic offert. Nos experts vous proposeront une architecture adaptée à votre réalité métier.
          </p>
          <Link 
            href="/contact"
            className={cn(
              "relative z-10 inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:-translate-y-1",
              "bg-persys-blue hover:bg-blue-500 text-white shadow-persys-blue/25"
            )}
          >
            Planifier un échange technique
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>

    </div>
  );
}