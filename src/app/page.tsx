"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  ArrowRight, 
  Server, 
  Eye, 
  ShieldCheck, 
  BadgeCheck, 
  Users, 
  Lock,
  LucideIcon 
} from "lucide-react";
import { HERO_CONTENT, VISION_CARDS, WHY_CHOOSE_US } from "@/constants/home";
// Imports centralisés pour les animations
import { containerVariants, itemVariants, heroItemVariants } from "@/styles/animations";
import { cn } from "@/lib/utils";

const IconMap: Record<string, LucideIcon> = {
  Server, Eye, ShieldCheck, BadgeCheck, Users, Lock
};

export default function Home() {
  return (
    <div className="w-full flex flex-col gap-24 pb-24">
      
      {/* 1. SECTION HERO */}
      <section className="relative w-full min-h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden pt-12">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-persys-blue/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center max-w-4xl"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-persys-blue/10 border border-persys-blue/20 text-persys-blue text-sm font-medium">
                <ShieldCheck className="w-4 h-4" />
                Expertise IT & Gouvernance
              </span>
            </motion.div>

            <motion.h1 
              variants={heroItemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight"
            >
              L'infrastructure Enterprise <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-persys-blue to-indigo-500">
                enfin accessible à votre TPE/PME.
              </span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-slate-400 mb-10 max-w-3xl leading-relaxed"
            >
              {HERO_CONTENT.subtitle}
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <Link 
                href={HERO_CONTENT.primaryCTA.href}
                className={cn(
                  "w-full sm:w-auto px-8 py-3.5 rounded-lg font-medium transition-colors duration-300 flex items-center justify-center",
                  "bg-persys-blue hover:bg-blue-500 text-white shadow-lg shadow-persys-blue/20"
                )}
              >
                {HERO_CONTENT.primaryCTA.label}
              </Link>
              
              <Link 
                href={HERO_CONTENT.secondaryCTA.href}
                className={cn(
                  "w-full sm:w-auto px-8 py-3.5 rounded-lg font-medium transition-colors duration-300 flex items-center justify-center gap-2 group",
                  "bg-slate-800/50 hover:bg-slate-700/80 border border-slate-700 backdrop-blur-sm text-slate-200"
                )}
              >
                {HERO_CONTENT.secondaryCTA.label}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. SECTION BENTO GRID (Piliers) */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {VISION_CARDS.map((card, idx) => {
            const IconComponent = IconMap[card.icon] || Server;
            return (
              <motion.div key={idx} variants={itemVariants}>
                <Link href={card.href || "#"} className="group block h-full">
                  <div className="glass-card h-full p-8 rounded-2xl border border-white/5 hover:border-persys-blue/30 transition-all duration-300 hover:-translate-y-1">
                    <div className="w-12 h-12 rounded-lg bg-persys-blue/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6 text-persys-blue" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{card.description}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* 3. SECTION FEATURES (Arguments) */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12"
        >
          {WHY_CHOOSE_US.map((feature, idx) => {
            const IconComponent = IconMap[feature.icon] || BadgeCheck;
            return (
              <motion.div 
                key={idx}
                variants={itemVariants}
                className="flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <IconComponent className="w-5 h-5 text-persys-blue" />
                  <h4 className="font-semibold text-slate-100">{feature.title}</h4>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed pl-8 border-l border-slate-800/50">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>
      
    </div>
  );
}