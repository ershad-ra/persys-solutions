import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Persys'Tech | Expertise Infrastructure N2/N3",
  description: "Solutions d'architecture réseau, cloud et cybersécurité sur mesure pour garantir la haute disponibilité de vos activités critiques.",
};

export default function TechLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}