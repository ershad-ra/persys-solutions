"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  ArrowRight, Compass, Shield, LineChart, Target, 
  Search, PenTool, FlaskConical, TrendingUp, CheckCircle, Network, LucideIcon
} from "lucide-react";
import { VISION_HERO, STRATEGIC_PILLARS, METHOD_STEPS, VALUE_PROPOSITION } from "@/constants/vision";
// Imports centralisés
import { containerVariants, itemVariants, heroItemVariants, scaleInVariants } from "@/styles/animations";
import { cn } from "@/lib/utils";


const IconMap: Record<string, LucideIcon> = {
  Compass, Shield, LineChart, Target, Search, PenTool, FlaskConical, TrendingUp
};

export default function VisionPage() {
  return (
    <div className="w-full flex flex-col pb-32">
      
      {/* 1. SECTION HERO (Orientation Conseil) */}
      <section className="relative w-full pt-32 pb-24 px-6 lg:px-8 flex flex-col items-center text-center overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-4xl mx-auto flex flex-col items-center"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium tracking-wide uppercase">
              <Compass className="w-4 h-4" />
              {VISION_HERO.badge}
            </span>
          </motion.div>

          <motion.h1 
            variants={heroItemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight"
          >
            {VISION_HERO.title.split(',').map((part, i) => (
              <span key={i} className="block md:inline">
                {i === 0 ? (
                  // Première partie : texte blanc normal
                  <>{part}, </>
                ) : (
                  // Deuxième partie : texte en dégradé
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-500">
                    {part}
                  </span>
                )}
                {/* Ajoute un saut de ligne uniquement après la première partie sur desktop */}
                {i === 0 && <br className="hidden md:block" />}
              </span>
            ))}
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-slate-300 font-medium max-w-2xl leading-relaxed mb-6"
          >
            {VISION_HERO.subtitle}
          </motion.p>
          
          <motion.p 
            variants={itemVariants}
            className="text-base text-slate-400 max-w-2xl leading-relaxed"
          >
            {VISION_HERO.introduction}
          </motion.p>
        </motion.div>
      </section>

      {/* 2. SECTION ENGAGEMENTS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 w-full mt-12 mb-32">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {STRATEGIC_PILLARS.map((pillar, idx) => {
            const IconComponent = IconMap[pillar.icon] || Compass;
            return (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="glass-card rounded-2xl p-8 border border-white/5 hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-2 group bg-slate-900/40"
              >
                <div className="w-14 h-14 rounded-full bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-indigo-500/20 transition-all">
                  <IconComponent className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{pillar.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{pillar.description}</p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {pillar.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="text-xs font-medium px-3 py-1 rounded-md bg-slate-800/50 text-slate-300 border border-white/5 hover:border-indigo-400/50 hover:text-indigo-300 transition-colors cursor-default"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* 3. SECTION "LE RÔLE DE VOTRE DSI" */}
      <section className="max-w-5xl mx-auto px-6 lg:px-8 w-full mb-40">
        <motion.div 
          variants={scaleInVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative glass-card rounded-3xl p-10 md:p-16 border-t border-indigo-500/20 overflow-hidden text-center"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50" />
          
          <div className="w-20 h-20 mx-auto rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-8 rotate-3">
            <Network className="w-10 h-10 text-indigo-400 -rotate-3" />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Votre DSI à temps partagé</h2>
          <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed mb-10">
            Nous n'agissons pas comme de simples prestataires, mais comme le prolongement de votre équipe de direction. Nous traduisons vos enjeux d'affaires en solutions technologiques viables, en assurant une communication transparente entre les décideurs et l'opérationnel.
          </p>

          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {VALUE_PROPOSITION.map((prop, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2">
                <CheckCircle className="w-6 h-6 text-indigo-400" />
                <span className="font-semibold text-slate-200">{prop.title}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 4. SECTION TIMELINE (La Méthode Persys) */}
      <section className="max-w-5xl mx-auto px-6 lg:px-8 w-full mb-32">
        <div className="text-center mb-20">
          <h2 className="text-3xl font-bold text-white mb-4">La Méthode Persys</h2>
          <p className="text-slate-400 text-lg">Un processus structuré pour garantir l'excellence opérationnelle.</p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-800 -translate-x-1/2" />

          <div className="flex flex-col gap-12 md:gap-24">
            {METHOD_STEPS.map((step, idx) => {
              const IconComponent = IconMap[step.icon] || Target;
              const isEven = idx % 2 === 0;

              return (
                <motion.div 
                  key={step.number}
                  variants={itemVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  className={cn(
                    "relative flex flex-col md:flex-row items-center gap-8 md:gap-0",
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  )}
                >
                  <div className={cn(
                    "w-full md:w-1/2 flex flex-col items-center text-center",
                    isEven ? 'md:pr-16 md:items-end md:text-right' : 'md:pl-16 md:items-start md:text-left'
                  )}>
                    <div className="text-indigo-500 font-black text-6xl opacity-20 mb-2 leading-none">
                      {step.number}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                    <p className="text-slate-400 leading-relaxed max-w-sm">{step.description}</p>
                  </div>

                  <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center hidden md:flex">
                    <div className="w-14 h-14 rounded-full bg-persys-dark border-4 border-slate-800 flex items-center justify-center z-10 group hover:border-indigo-500 transition-colors duration-300">
                      <IconComponent className="w-6 h-6 text-indigo-400" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CTA MASSIF */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 w-full">
        <motion.div 
          variants={scaleInVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-center text-center p-12 rounded-3xl bg-indigo-600/10 border border-indigo-500/20"
        >
          <h2 className="text-3xl font-bold text-white mb-6">Prêt à reprendre le contrôle de votre SI ?</h2>
          <Link 
            href="/contact"
            className={cn(
              "inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:-translate-y-1",
              "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/25"
            )}
          >
            Définissons votre trajectoire IT
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>

    </div>
  );
}