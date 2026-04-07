export type ClientType = {
  id: string;
  category: string;
  description: string;
  icon: string;
};

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  content: string;
};

// 1. Contenu du Hero & Placeholder
export const CLIENTS_HERO = {
  title: "Bâtissons l'Avenir Ensemble",
  subtitle: "L'histoire de Persys Solutions s'écrit maintenant. De la TPE au cabinet libéral, nous accompagnons les structures qui exigent l'excellence informatique.",
  placeholderTitle: "Votre Logo - Espace réservé à votre entreprise",
  placeholderSubtitle: "Soyez notre partenaire privilégié et bénéficiez d'un accompagnement ultra-personnalisé pour la refonte et le pilotage de votre SI."
};

// 2. Typologie de clients ciblés
export const CLIENT_TYPES: ClientType[] = [
  {
    id: "sante",
    category: "Santé & Libéral",
    description: "Nous sécurisons vos données sensibles et garantissons la continuité de service pour vos cabinets et centres médicaux.",
    icon: "HeartPulse"
  },
  {
    id: "industrie",
    category: "TPE/PME Industrielles",
    description: "Nous déployons des réseaux robustes (LAN/WIFI) et assurons le Maintien en Conditions Opérationnelles de vos chaînes de production.",
    icon: "Factory"
  },
  {
    id: "services",
    category: "Services & Conseil",
    description: "Nous facilitons la mobilité et le travail collaboratif de vos équipes grâce à des architectures Cloud hybrides hautement sécurisées.",
    icon: "Briefcase"
  }
];

// 3. Témoignages (Anticipés / Bêta-testeurs / Anonymisés pour le lancement)
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Direction Générale",
    role: "PME Industrielle",
    company: "Secteur Manufacturier",
    content: "L'expertise N3 apportée par Persys Solutions nous a permis de stabiliser notre cœur de réseau. Leur réactivité est digne d'une DSI interne."
  },
  {
    name: "Associé Gérant",
    role: "Cabinet de Conseil",
    company: "Secteur Tertiaire",
    content: "Nous cherchions plus qu'un prestataire technique : un véritable partenaire capable de comprendre nos enjeux de sécurité et de mobilité. Pari réussi."
  }
];