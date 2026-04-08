import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de Confidentialité | Persys Solutions",
  description: "Découvrez notre politique de gestion des données personnelles (RGPD) et les engagements de Persys Solutions pour la protection de votre vie privée.",
};

export default function ConfidentialiteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}