"use client";

import React, { useEffect, useRef } from "react";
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
import { containerVariants, itemVariants, heroItemVariants } from "@/styles/animations";
import { cn } from "@/lib/utils";

const IconMap: Record<string, LucideIcon> = {
  Server, Eye, ShieldCheck, BadgeCheck, Users, Lock
};

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Force la lecture de la vidéo au montage du composant (Correctif Mobile)
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.warn("L'autostart a été bloqué par le navigateur (Economie d'énergie ?) :", error);
      });
    }
  }, []);

  return (
    <div className="w-full flex flex-col gap-24 pb-24">
      
      {/* 1. SECTION HERO AVEC VIDÉO SANS FLOU & FORCE PLAY */}
      <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-slate-950">
        
        {/* CONTENEUR VIDÉO & OVERLAY */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            controls={false}
            disablePictureInPicture
            preload="auto"
            className="w-full h-full object-cover brightness-[0.75] contrast-[1.1]"
          >
            <source src="/videos/video-home-page.mp4" type="video/mp4" />
          </video>

          {/* Overlay sombre (Contraste pour le texte sans flouter la vidéo) */}
          <div className="absolute inset-0 bg-slate-950/40 bg-gradient-to-b from-slate-950/30 via-transparent to-slate-950" />
          
          {/* Overlay Texture Grain (Donne une impression de netteté) */}
          <div className="absolute inset-0 opacity-[0.12] pointer-events-none mix-blend-overlay" 
               style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }} 
          />
        </div>

        {/* CONTENU TEXTUEL */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center max-w-4xl"
          >
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-persys-blue/20 border border-persys-blue/30 text-white text-sm font-medium">
                <ShieldCheck className="w-4 h-4 text-persys-blue" />
                Expertise IT & Gouvernance
              </span>
            </motion.div>

            <motion.h1 
              variants={heroItemVariants}
              className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight drop-shadow-2xl"
            >
              L'infrastructure Enterprise <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-persys-blue to-indigo-400">
                enfin accessible à votre TPE/PME.
              </span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-white mb-10 max-w-3xl leading-relaxed font-medium drop-shadow-lg"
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
                  "w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center",
                  "bg-persys-blue hover:bg-blue-500 text-white shadow-xl shadow-persys-blue/20 hover:-translate-y-1"
                )}
              >
                {HERO_CONTENT.primaryCTA.label}
              </Link>
              
              <Link 
                href={HERO_CONTENT.secondaryCTA.href}
                className={cn(
                  "w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-2 group",
                  "bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md text-white hover:-translate-y-1"
                )}
              >
                {HERO_CONTENT.secondaryCTA.label}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* INDICATEUR DE SCROLL */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 opacity-30 animate-bounce">
          <div className="w-1 h-12 rounded-full bg-gradient-to-b from-white to-transparent" />
        </div>
      </section>

      {/* 2. SECTION BENTO GRID */}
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

      {/* 3. SECTION FEATURES */}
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
                  <div className="p-2 rounded-lg bg-slate-800/50">
                    <IconComponent className="w-5 h-5 text-persys-blue" />
                  </div>
                  <h4 className="font-semibold text-slate-100">{feature.title}</h4>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed pl-4 border-l border-persys-blue/20">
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