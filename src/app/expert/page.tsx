"use client";

import { motion } from "framer-motion";
import Image from "next/image"; // <-- Ajout de l'import Image de Next.js
import { ExternalLink, User, Shield, Cloud, Server } from "lucide-react";
import { EXPERT_DATA } from "@/constants/expert";
// Imports centralisés de notre architecture
import { containerVariants, itemVariants, scaleInVariants } from "@/styles/animations";
import { cn } from "@/lib/utils";

export default function ExpertPage() {
  return (
    <div className="w-full flex flex-col pb-32">
      
      {/* 1. SECTION HERO MINIMALISTE */}
      <section className="relative w-full pt-32 pb-16 px-6 lg:px-8 flex flex-col items-center text-center overflow-hidden">
        {/* Lueur de fond discrète */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-persys-blue/10 blur-[100px] rounded-full pointer-events-none" />
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-3xl mx-auto flex flex-col items-center"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/50 border border-white/10 text-slate-300 text-sm font-medium tracking-wide uppercase backdrop-blur-md">
              <User className="w-4 h-4 text-persys-blue" />
              L'Architecte
            </span>
          </motion.div>
          <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6">
            {EXPERT_DATA.title}
          </motion.h1>
        </motion.div>
      </section>

      {/* 2. COMPOSANT EXPERT PROFILE (Split Layout) */}
      <section className="max-w-6xl mx-auto px-6 lg:px-8 w-full mt-8">
        <motion.div 
          variants={scaleInVariants}
          initial="hidden"
          animate="visible"
          className="glass-card rounded-3xl overflow-hidden border border-white/10 relative shadow-2xl shadow-persys-dark/50"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Colonne de Gauche : Photo / Illustration */}
            <div className="lg:col-span-5 relative min-h-[350px] lg:min-h-full bg-slate-900 border-b lg:border-b-0 lg:border-r border-white/5 flex flex-col items-center justify-center p-12 overflow-hidden group">
              {/* Effet visuel d'arrière-plan */}
              <div className="absolute inset-0 bg-gradient-to-br from-persys-blue/20 to-indigo-900/20 opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
              
{/* === BLOC PHOTO AVEC HALO LUMINEUX === */}
              <div className="relative flex items-center justify-center mb-6 group shrink-0">
                
                {/* 1. Le Halo Extérieur (S'anime au survol) */}
                <div className="absolute inset-0 bg-persys-blue/20 rounded-[3rem] blur-2xl group-hover:bg-persys-blue/40 group-hover:blur-3xl transition-all duration-700 opacity-70 group-hover:opacity-100" />
                
                {/* 2. La Carte Portrait */}
                <div className="relative z-10 w-64 md:w-72 aspect-[4/5] rounded-3xl border border-white/10 bg-slate-900/80 overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                  
                  {/* 3. Le Halo Intérieur (Lumière de studio derrière la personne) */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-persys-blue/40 rounded-full blur-[60px]" />

                  {/* Votre Photo */}
                  <Image 
                    src="/Ershad_Ramezani.png" 
                    alt="Ershad RAMEZANI - Architecte SI" 
                    fill 
                    className="object-cover object-top relative z-10 transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 256px, 288px"
                    priority
                  />
                  
                  {/* 4. Dégradé sombre en bas pour incruster parfaitement l'image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent opacity-90 z-20 pointer-events-none" />
                </div>
              </div>
              {/* === FIN DU BLOC PHOTO === */}
              
              <p className="relative z-10 text-slate-300 text-sm font-semibold tracking-widest uppercase text-center">
                Ershad RAMEZANI
              </p>
            </div>

            {/* Colonne de Droite : Contenu et CTA */}
            <div className="lg:col-span-7 p-10 md:p-16 flex flex-col justify-center relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-persys-blue/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
              
              <div className="flex items-center gap-4 mb-8 text-persys-blue/60">
                <Server className="w-5 h-5" />
                <Cloud className="w-5 h-5" />
                <Shield className="w-5 h-5" />
              </div>

              <div className="flex flex-col gap-6 mb-12">
                {EXPERT_DATA.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-lg text-slate-300 leading-relaxed font-light">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-auto pt-8 border-t border-white/5">
                <a 
                  href={EXPERT_DATA.portfolioCTA.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 w-full sm:w-auto",
                    "bg-persys-blue hover:bg-blue-500 text-white shadow-lg shadow-persys-blue/20 hover:-translate-y-1 group"
                  )}
                >
                  {EXPERT_DATA.portfolioCTA.label}
                  <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </div>
            </div>

          </div>
        </motion.div>
      </section>

    </div>
  );
}