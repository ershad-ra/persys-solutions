"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MENTIONS_LEGALES } from "@/constants/legal";

export default function MentionsLegalesPage() {
  return (
    <div className="w-full flex flex-col pb-32">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 w-full pt-32">
        
        {/* Bouton Retour */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors duration-300 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Retour à l'accueil
          </Link>
        </motion.div>

        {/* En-tête */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-16"
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">{MENTIONS_LEGALES.title}</h1>
          <p className="text-slate-400 text-lg">{MENTIONS_LEGALES.subtitle}</p>
        </motion.div>

        {/* Contenu généré depuis la constante */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col gap-8"
        >
          {MENTIONS_LEGALES.sections.map((section, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-8 border border-white/5">
              <h2 className="text-xl font-bold text-white mb-4">{section.title}</h2>
              <div className="flex flex-col gap-2">
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx} className="text-slate-400 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}