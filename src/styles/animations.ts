import { Variants } from "framer-motion";

/**
 * Conteneur principal pour orchestrer l'apparition en cascade (Stagger)
 * de ses enfants.
 */
export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Délai entre chaque enfant
    },
  },
};

/**
 * Apparition standard vers le haut (Fade In Up)
 * Idéal pour les cartes, les listes et les blocs de texte.
 */
export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/**
 * Apparition légèrement plus lente, spécifiquement calibrée
 * pour les textes massifs des sections Hero.
 */
export const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/**
 * Fondu d'apparition simple (Fade In), sans mouvement vertical.
 * Utile pour les arrière-plans, les images ou les bordures.
 */
export const pageTransitionVariants: Variants = {
  pageInitial: { 
    opacity: 0, 
    y: 10 
  },
  pageAnimate: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.4, ease: "easeOut" } 
  },
  pageExit: { 
    opacity: 0, 
    y: -10, 
    transition: { duration: 0.3, ease: "easeIn" } 
  },
};

/**
 * Apparition avec un léger effet de zoom (Scale In).
 * Parfait pour mettre en valeur un CTA massif ou un élément central.
 */
export const scaleInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};