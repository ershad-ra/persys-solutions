"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Terminal, ServerOff } from "lucide-react";
import { containerVariants, itemVariants } from "@/styles/animations";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="w-full flex flex-col items-center justify-center min-h-[calc(100vh-20rem)] pb-32 pt-20 px-6">
      
      {/* Lueur d'arrière-plan */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-red-900/10 blur-[100px] rounded-full pointer-events-none" />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-2xl mx-auto flex flex-col items-center text-center"
      >
        <motion.div variants={itemVariants} className="relative mb-8">
          <div className="w-24 h-24 rounded-3xl bg-slate-900 border border-slate-800 flex items-center justify-center shadow-2xl">
            <ServerOff className="w-12 h-12 text-slate-500" />
          </div>
          {/* Badge d'erreur de style "Terminal" */}
          <div className="absolute -bottom-3 -right-4 px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono font-bold rounded-lg flex items-center gap-2 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            ERR_404
          </div>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
          Connexion Perdue
        </motion.h1>

        <motion.p variants={itemVariants} className="text-lg text-slate-400 mb-10 max-w-md leading-relaxed">
          Impossible de résoudre cette adresse. La page que vous cherchez a peut-être été déplacée ou n'existe plus sur nos serveurs.
        </motion.p>

        <motion.div variants={itemVariants}>
          <Link 
            href="/"
            className={cn(
              "inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-medium transition-all duration-300 group",
              "bg-slate-800/50 hover:bg-persys-blue text-slate-300 hover:text-white border border-slate-700 hover:border-persys-blue"
            )}
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Rétablir la connexion (Accueil)
          </Link>
        </motion.div>

        {/* Console décorative */}
        <motion.div 
          variants={itemVariants}
          className="mt-16 w-full max-w-sm text-left p-4 rounded-lg bg-slate-950 border border-slate-900 font-mono text-xs text-slate-600"
        >
          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-900">
            <Terminal className="w-3 h-3" />
            <span>persys_diagnostic.log</span>
          </div>
          <p className="text-slate-500">{">"} ping requested_url</p>
          <p className="text-red-900/80">{">"} Request timeout for icmp_seq 0</p>
          <p className="text-red-900/80">{">"} Error 404: Route not found</p>
          <p className="animate-pulse mt-2">_</p>
        </motion.div>

      </motion.div>
    </div>
  );
}