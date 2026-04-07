"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  ArrowRight, Activity, ServerCog, Lightbulb, 
  CheckCircle2, XCircle, ShieldCheck, Clock, LucideIcon 
} from "lucide-react";
import { TANCE_HERO, SUPPORT_SERVICES, TIMELINE_STEPS, SCOPE } from "@/constants/persistence";
// Imports centralisés
import { containerVariants, itemVariants, heroItemVariants, scaleInVariants } from "@/styles/animations";
import { cn } from "@/lib/utils";

const IconMap: Record<string, LucideIcon> = {
  ServerCog, Activity, Lightbulb
};

export default function TancePage() {
  return (
    <div className="w-full flex flex-col pb-32">
      
      {/* 1. BANDEAU NOC */}
      <div className="w-full bg-slate-900 border-b border-slate-800 py-3 px-6 flex items-center justify-center gap-3 text-sm font-medium">
        <div className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
        </div>
        <span className="text-emerald-400 tracking-wide uppercase">Monitoring Actif : Tous les systèmes sont opérationnels</span>
      </div>

      {/* 2. SECTION HERO */}
      <section className="relative w-full pt-20 pb-20 px-6 lg:px-8 flex flex-col items-center text-center overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-emerald-900/10 blur-[100px] rounded-full pointer-events-none" />
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-4xl mx-auto flex flex-col items-center"
        >
          <motion.div variants={itemVariants} className="w-20 h-20 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-8">
            <ShieldCheck className="w-10 h-10 text-emerald-400" />
          </motion.div>
          
          <motion.h1 variants={heroItemVariants} className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6">
            {TANCE_HERO.title}
          </motion.h1>
          
          <motion.h2 variants={itemVariants} className="text-xl md:text-2xl text-emerald-400 font-medium mb-8">
            {TANCE_HERO.subtitle}
          </motion.h2>

          <motion.p variants={itemVariants} className="text-lg text-slate-400 max-w-3xl leading-relaxed">
            {TANCE_HERO.pitch}
          </motion.p>
        </motion.div>
      </section>

      {/* 3. SECTION SERVICES */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 w-full mb-32">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {SUPPORT_SERVICES.map((service) => {
            const IconComponent = IconMap[service.icon] || Activity;
            return (
              <motion.div 
                key={service.id}
                variants={itemVariants}
                className={cn(
                  "glass-card rounded-2xl p-8 border border-white/5 transition-all duration-300 group flex flex-col h-full",
                  "hover:border-emerald-500/30 hover:-translate-y-2 hover:shadow-xl hover:shadow-emerald-900/20"
                )}
              >
                <div className="w-14 h-14 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">{service.description}</p>
                
                <ul className="flex flex-col gap-3 mt-auto pt-6 border-t border-white/5">
                  {service.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* 4. SECTION TIMELINE (Cycle de Vie Annuel) */}
      <section className="max-w-5xl mx-auto px-6 lg:px-8 w-full mb-32 bg-slate-900/50 rounded-3xl p-8 md:p-16 border border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white mb-4">Le Cycle de Vie de votre Service</h2>
          <p className="text-slate-400">Une méthodologie proactive en 4 étapes continues.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 relative"
        >
          <div className="hidden md:block absolute top-6 left-10 right-10 h-0.5 bg-slate-800" />
          
          {TIMELINE_STEPS.map((step, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="relative flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 rounded-full bg-persys-dark border-4 border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold z-10 mb-6">
                {idx + 1}
              </div>
              <h3 className="text-lg font-bold text-slate-100 mb-3">{step.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 5. PÉRIMÈTRE D'INTERVENTION */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 w-full mb-32">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <motion.div variants={itemVariants} className="glass-card rounded-2xl p-8 border-t-4 border-t-emerald-500">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-emerald-500" />
              Périmètre Persys
            </h3>
            <ul className="flex flex-col gap-4">
              {SCOPE.included.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-card rounded-2xl p-8 border-t-4 border-t-slate-700 opacity-80">
            <h3 className="text-xl font-bold text-slate-400 mb-6 flex items-center gap-3">
              <XCircle className="w-6 h-6 text-slate-500" />
              Hors Périmètre
            </h3>
            <ul className="flex flex-col gap-4">
              {SCOPE.excluded.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-500">
                  <XCircle className="w-5 h-5 text-slate-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </section>

      {/* 6. CTA MASSIF */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 w-full text-center">
        <motion.div 
          variants={scaleInVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="p-12 rounded-3xl bg-emerald-900/20 border border-emerald-500/20"
        >
          <h2 className="text-3xl font-bold text-white mb-6">Prêt à fiabiliser votre infrastructure ?</h2>
          <Link 
            href="/contact"
            className={cn(
              "inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:-translate-y-1",
              "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/25"
            )}
          >
            Sécurisez votre activité
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>

    </div>
  );
}