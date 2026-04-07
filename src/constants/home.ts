// Typage des données
export type HeroContent = {
  title: string;
  subtitle: string;
  primaryCTA: { label: string; href: string };
  secondaryCTA: { label: string; href: string };
};

export type FeatureCard = {
  title: string;
  description: string;
  icon: string;
  href?: string;
};

// 1. Contenu du Hero
export const HERO_CONTENT: HeroContent = {
  title: "L'infrastructure \"Enterprise\" enfin accessible à votre TPE/PME.",
  subtitle: "Nous bâtissons, sécurisons et pilotons les fondations numériques de votre entreprise. Ne subissez plus votre informatique : transformez-la en un moteur de croissance stable, supervisé et résilient.",
  primaryCTA: { label: "Explorer nos expertises", href: "/tech" },
  secondaryCTA: { label: "Diagnostic offert", href: "/contact" }
};

// 2. Les 3 Piliers (Bento Grid)
export const VISION_CARDS: FeatureCard[] = [
  {
    title: "Persys'Tech",
    description: "L'ingénierie système et réseau de haut niveau. Nous déployons des architectures robustes et pérennes.",
    href: "/tech",
    icon: "Server"
  },
  {
    title: "Persys'Vision",
    description: "Notre méthode d'audit et de gouvernance. Nous alignons l'IT sur vos objectifs stratégiques.",
    href: "/vision",
    icon: "Eye"
  },
  {
    title: "Persys'Tance",
    description: "Accompagnement et support proactif. Une infogérance nouvelle génération pour votre tranquillité.",
    href: "/tance",
    icon: "ShieldCheck"
  }
];

// 3. Arguments de confiance (Features)
export const WHY_CHOOSE_US: FeatureCard[] = [
  {
    title: "Expertise N2/N3",
    description: "Nous apportons des compétences avancées pour résoudre les défis complexes, au-delà du simple 'helpdesk'.",
    icon: "BadgeCheck"
  },
  {
    title: "Proximité & Agilité",
    description: "Nous sommes un partenaire réactif, qui comprend véritablement les enjeux et la réalité métier des entrepreneurs.",
    icon: "Users"
  },
  {
    title: "Sécurité by Design",
    description: "La cybersécurité n'est pas une option. Nous l'intégrons dès la conception de vos infrastructures.",
    icon: "Lock"
  }
];