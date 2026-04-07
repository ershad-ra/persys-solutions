export type HeroData = {
  title: string;
  subtitle: string;
  pitch: string;
};

export type SupportService = {
  id: string;
  title: string;
  description: string;
  icon: string;
  points: string[];
};

export type TimelineStep = {
  title: string;
  description: string;
};

export type Scope = {
  included: string[];
  excluded: string[];
};

// 1. Contenu du Hero
export const TANCE_HERO: HeroData = {
  title: "Persys'Tance",
  subtitle: "Parce qu'une infrastructure performante ne doit jamais s'arrêter.",
  pitch: "Nous ne réparons pas vos ordinateurs, nous pilotons la santé de votre entreprise. Persys'Tance assure la surveillance, la sécurité et l'évolution de vos serveurs et réseaux pour garantir que votre outil de travail reste toujours disponible, performant et à jour."
};

// 2. Les Cartes de Services
export const SUPPORT_SERVICES: SupportService[] = [
  {
    id: "mco",
    title: "Santé du Système (MCO)",
    description: "Gestion du cycle de vie de vos serveurs et équipements réseaux.",
    icon: "ServerCog",
    points: [
      "Mises à jour critiques des systèmes",
      "Optimisation des performances serveurs",
      "Gestion des accès et de la sécurité"
    ]
  },
  {
    id: "vigilance",
    title: "Vigilance Active",
    description: "Un centre de contrôle dédié à vos ressources critiques.",
    icon: "Activity",
    points: [
      "Monitoring permanent (Zabbix)",
      "Vérification quotidienne des sauvegardes",
      "Anticipation des pannes matérielles"
    ]
  },
  {
    id: "conseil",
    title: "Expertise & Conseil",
    description: "Votre Architecte SI dédié pour anticiper le futur.",
    icon: "Lightbulb",
    points: [
      "Audit trimestriel de sécurité",
      "Rapport de santé mensuel simplifié",
      "Aide au choix de nouveaux investissements"
    ]
  }
];

// 3. La Timeline (Cycle de Vie)
export const TIMELINE_STEPS: TimelineStep[] = [
  {
    title: "Mise en Production",
    description: "Votre nouvelle architecture est déployée et documentée."
  },
  {
    title: "Surveillance 24h/7j",
    description: "Nos sondes surveillent vos serveurs et alertent en temps réel."
  },
  {
    title: "Maintien Opérationnel",
    description: "Nous réalisons les mises à jour critiques et sécurisons vos données chaque mois."
  },
  {
    title: "Conseil Stratégique",
    description: "Réunion trimestrielle pour adapter votre informatique à votre croissance."
  }
];

// 4. Périmètre d'Intervention
export const SCOPE: Scope = {
  included: [
    "Disponibilité serveurs/stockage",
    "Protection réseaux (Firewalls/VPN)",
    "Garantie des sauvegardes",
    "Performance Cloud"
  ],
  excluded: [
    "Dépannage postes de travail/imprimantes",
    "Support bureautique (Office/Mails)",
    "Maintenance matérielle PC"
  ]
};