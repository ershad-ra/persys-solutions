export type ExpertData = {
  title: string;
  paragraphs: string[];
  portfolioCTA: {
    label: string;
    href: string;
  };
};

export const EXPERT_DATA: ExpertData = {
  title: "L'Expertise au service de votre SI",
  paragraphs: [
    "Derrière Persys Solutions, il y a un Architecte Système & Réseau passionné. Mon rôle n'est pas de réparer des ordinateurs, mais de bâtir les fondations numériques de votre croissance.",
    "Je m'adresse aux dirigeants de TPE/PME qui considèrent l'informatique comme un levier stratégique : Virtualisation, Cloud, Sécurité et PRA."
  ],
  portfolioCTA: {
    label: "Consulter mon Portfolio Technique",
    // Lien pointant vers votre sous-domaine portfolio (comme défini dans la Navbar)
    href: "https://p.persys.fr" 
  }
};