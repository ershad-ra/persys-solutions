"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import { CONFIDENTIALITE } from "@/constants/legal";

export default function ConfidentialitePage() {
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
          <div className="w-16 h-16 rounded-2xl bg-persys-blue/10 flex items-center justify-center mb-6">
            <Shield className="w-8 h-8 text-persys-blue" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">{CONFIDENTIALITE.title}</h1>
          <p className="text-slate-400 text-lg">{CONFIDENTIALITE.subtitle}</p>
        </motion.div>

        {/* Contenu généré depuis la constante */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col gap-8"
        >
          <div className="glass-card rounded-2xl p-8 border border-white/5 text-slate-400 leading-relaxed">
            <p>{CONFIDENTIALITE.introduction}</p>
          </div>

          {CONFIDENTIALITE.sections.map((section, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-8 border border-white/5">
              <h2 className="text-xl font-bold text-white mb-4">{section.title}</h2>
              
              {section.description && (
                <p className="text-slate-400 leading-relaxed">{section.description}</p>
              )}
              
              {section.list && (
                <ul className="list-disc pl-6 mt-4 text-slate-400 space-y-2">
                  {section.list.map((item, iIdx) => (
                    <li key={iIdx}>{item}</li>
                  ))}
                </ul>
              )}

              {section.footer && (
                <p className="text-slate-400 leading-relaxed mt-6 pt-6 border-t border-white/5">
                  {section.footer}
                </p>
              )}
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}