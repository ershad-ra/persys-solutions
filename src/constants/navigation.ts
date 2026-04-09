// Typage strict
export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
  description?: string; // NOUVELLE PROPRIÉTÉ POUR LE SURVOL
};

export type ClientSpaceOption = {
  label: string;
  description: string;
  icon: "FileText" | "LifeBuoy";
  href: string;
};

export const NAV_LINKS: NavLink[] = [
  { label: "Persys'Tech", href: "/tech", description: "Infrastructures et réseaux" },
  { label: "Persys'Vision", href: "/vision", description: "Stratégie et audit SI" },
  { label: "Persys'Tance", href: "/tance", description: "Support et maintenance" },
  { label: "L'Expert", href: "/expert", description: "Découvrez notre expertise" },
  { label: "Nos clients", href: "/clients", description: "Ils nous font confiance" },
  { label: "Contact", href: "/contact", description: "Échangez avec nous" },
];

export const CLIENT_SPACE_OPTIONS: ClientSpaceOption[] = [
  {
    label: "Devis & Facturation",
    description: "Accédez à votre comptabilité et vos contrats.",
    icon: "FileText",
    href: "https://erp.persys.fr/login?redirect-to=/invoices",
  },
  {
    label: "Portail Client & Ticketing",
    description: "Suivez vos demandes d'intervention via Jira JSM.",
    icon: "LifeBuoy",
    href: "https://erp.persys.fr/login?redirect-to=/helpdesk/my-tickets",
  }
];

// Liens légaux du Footer
export const FOOTER_LEGAL_LINKS: NavLink[] = [
  { label: "Mentions Légales", href: "/mentions-legales" },
  { label: "Politique de Confidentialité", href: "/confidentialite" },
];