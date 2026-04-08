"use client";

import { motion } from "framer-motion";
import { pageTransitionVariants } from "@/styles/animations";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={pageTransitionVariants}
      initial="pageInitial"
      animate="pageAnimate"
      // inherit={false} est crucial : il empêche l'animation de la page 
      // de forcer l'animation de tes composants internes (Hero, cartes, etc.)
      inherit={false} 
      className="flex-grow flex flex-col w-full"
    >
      {children}
    </motion.div>
  );
}