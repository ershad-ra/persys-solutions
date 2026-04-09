// Typage strict
export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ClientSpaceOption = {
  label: string;
  description: string;
  icon: "FileText" | "LifeBuoy";
  href: string;
};

export const NAV_LINKS: NavLink[] = [
  { label: "Persys'Tech", href: "/tech" },
  { label: "Persys'Vision", href: "/vision" },
  { label: "Persys'Tance", href: "/tance" },
  { label: "L'Expert", href: "/expert" }, // Le lien vers la page Expert remplace le lien externe du Portfolio
  { label: "Nos clients", href: "/clients" },
  { label: "Contact", href: "/contact" },
];

export const CLIENT_SPACE_OPTIONS: ClientSpaceOption[] = [
  {
    label: "Devis & Facturation",
    description: "Accédez à votre comptabilité et vos contrats.",
    icon: "FileText",
    // Use encoded characters and remove the trailing #login if possible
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