import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions Légales | Persys Solutions",
  description: "Mentions légales et informations juridiques concernant l'éditeur et l'hébergement du site internet de Persys Solutions.",
};

export default function MentionsLegalesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}