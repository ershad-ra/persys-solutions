export type TechSolution = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  icon: string;
  href: string;
};

export type MethodologyStep = {
  title: string;
  description: string;
  number: string;
};

// 1. Contenu du Hero
export const TECH_HERO = {
  title: "L'Expertise Haute Disponibilité",
  subtitle: "Nous concevons, déployons et sécurisons des architectures résilientes, pensées pour supporter vos activités critiques sans la moindre interruption.",
};

// 2. Les Domaines d'Expertise (Sections & Sub-nav)
export const SOLUTIONS_LIST: TechSolution[] = [
  {
    id: "infra",
    title: "Infrastructure",
    subtitle: "Robustesse & Haute Disponibilité",
    description: "Conception de socles on-premise pour supporter vos activités critiques sans interruption. Nous garantissons la pérennité de vos données.",
    tags: ["Cluster HA", "Virtualisation", "Stockage SAN/NAS", "Sauvegarde 3-2-1-0", "Veeam"],
    icon: "Server",
    href: "/contact?sujet=infra"
  },
  {
    id: "reseau",
    title: "Réseau",
    subtitle: "Connectivité & Performance",
    description: "Une infrastructure agile et segmentée pour garantir la fluidité de vos échanges, de l'accès utilisateur jusqu'au cœur de réseau.",
    tags: ["Core HA", "2-Tier/3-Tier Architecture", "VPN IPsec", "LAN/WAN", "SD-WAN"],
    icon: "Network",
    href: "/contact?sujet=reseau"
  },
  {
    id: "securite",
    title: "Sécurité",
    subtitle: "Protection & Vigilance",
    description: "Sécurisation multicouche de votre patrimoine numérique contre les menaces modernes. Une approche 'Security by Design'.",
    tags: ["Firewall HA", "VLAN Segmentation", "RADIUS/NPS", "SIEM (Graylog)", "IDS/IPS"],
    icon: "Shield",
    href: "/contact?sujet=securite"
  },
  {
    id: "cloud",
    title: "Cloud",
    subtitle: "Flexibilité & Cloud Intelligent",
    description: "Le meilleur du Cloud (IaaS, PaaS, SaaS) adapté à vos besoins réels. Nous orchestrons vos environnements hybrides ou full cloud.",
    tags: ["Azure", "AWS", "M365", "Cloud Hybride", "Migration Cloud"],
    icon: "Cloud",
    href: "/contact?sujet=cloud"
  },
  {
    id: "applicatif",
    title: "Poste de Travail",
    subtitle: "Gestion & Automatisation",
    description: "Centralisation des identités et automatisation complète du cycle de vie de vos équipements et de vos utilisateurs.",
    tags: ["Active Directory", "WDS/FOG", "WSUS", "Gestion d'identité", "MDM"],
    icon: "Monitor",
    href: "/contact?sujet=applicatif"
  }
];

// 3. Méthodologie d'intervention
export const METHODOLOGY: MethodologyStep[] = [
  {
    number: "01",
    title: "Audit & Cartographie",
    description: "Nous analysons votre existant pour identifier les vulnérabilités et les goulots d'étranglement de votre SI."
  },
  {
    number: "02",
    title: "Conception & Architecture",
    description: "Nous designons une solution sur-mesure, documentée et alignée sur vos enjeux stratégiques."
  },
  {
    number: "03",
    title: "Déploiement & Migration",
    description: "Nous intégrons les nouvelles solutions sans interruption de service pour vos utilisateurs."
  },
  {
    number: "04",
    title: "Optimisation & Transfert",
    description: "Nous documentons l'infrastructure et pouvons assurer le maintien en conditions opérationnelles (MCO)."
  }
];