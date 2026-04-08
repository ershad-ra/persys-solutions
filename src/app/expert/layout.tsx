import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "L'Architecte | L'Expert derrière Persys Solutions",
  description: "Découvrez l'Architecte Système & Réseau passionné qui conçoit, déploie et sécurise les fondations numériques de votre entreprise.",
};

export default function ExpertLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}