export type StrategicPillar = {
  title: string;
  description: string;
  icon: string;
  tags: string[]; // Ajout de tags pour respecter la demande de micro-interactions
};

export type MethodStep = {
  number: string;
  title: string;
  description: string;
  icon: string;
};

export type ValueProposition = {
  title: string;
  description: string;
};

// 1. Contenu du Hero
export const VISION_HERO = {
  badge: "Conseil Stratégique",
  title: "Pilotez votre croissance, nous pilotons votre SI.",
  subtitle: "Une vision stratégique pour transformer votre informatique en levier de performance.",
  introduction: "Parce qu'une infrastructure performante commence par une réflexion stratégique, Persys Solutions vous accompagne au-delà de la simple technique."
};

// 2. Nos Engagements (Piliers Stratégiques)
export const STRATEGIC_PILLARS: StrategicPillar[] = [
  {
    title: "Audit & Schéma Directeur",
    description: "Analyse de l'existant, identification des leviers d'amélioration et définition d'une trajectoire IT claire à 3 ans.",
    icon: "Compass",
    tags: ["Cartographie SI", "Roadmap 3 ans", "Analyse de risques"]
  },
  {
    title: "Gouvernance & Sécurité",
    description: "Mise en place d'une politique de sécurité globale, maintien de la conformité et gestion proactive des cyber-risques.",
    icon: "Shield",
    tags: ["Conformité", "PRA/PCA", "Politique de Sécurité"]
  },
  {
    title: "Optimisation des Coûts",
    description: "Rationalisation de vos licences et abonnements, choix éclairés entre solutions Open Source et écosystèmes Cloud.",
    icon: "LineChart",
    tags: ["FinOps", "Rationalisation", "Open Source vs Cloud"]
  }
];

// 3. La Méthode Persys (Timeline)
export const METHOD_STEPS: MethodStep[] = [
  {
    number: "01",
    title: "Audit & Diagnostic",
    description: "Analyse profonde de l'existant, identification des points de rupture et cartographie complète du SI actuel.",
    icon: "Search"
  },
  {
    number: "02",
    title: "Design d'Architecture",
    description: "Conception du schéma directeur et de l'architecture cible, alignée sur vos objectifs de croissance et de sécurité.",
    icon: "PenTool"
  },
  {
    number: "03",
    title: "POC (Proof of Concept)",
    description: "Validation des choix technologiques par des tests en environnement réduit pour garantir une transition sans risque.",
    icon: "FlaskConical"
  },
  {
    number: "04",
    title: "Déploiement & Gouvernance",
    description: "Mise en œuvre experte, documentation technique exhaustive et transfert de compétences pour une gestion pérenne.",
    icon: "Target"
  }
];

// 4. Proposition de Valeur
export const VALUE_PROPOSITION: ValueProposition[] = [
  {
    title: "Disponibilité",
    description: "Un SI résilient, pensé pour ne jamais interrompre votre chaîne de valeur."
  },
  {
    title: "Sérénité",
    description: "Reposez-vous sur une équipe d'experts qui veille sur votre patrimoine numérique."
  },
  {
    title: "Prévisibilité",
    description: "Fini les coûts cachés. Nous lissons vos investissements technologiques."
  }
];