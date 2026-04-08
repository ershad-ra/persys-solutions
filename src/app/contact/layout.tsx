import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contactez-nous | Diagnostic IT Offert - Persys Solutions",
  description: "Échangeons sur vos enjeux d'infrastructure. Nos experts vous répondent sous 24h pour vous proposer un accompagnement sur mesure.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}