import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nos Clients | Confiance & Témoignages - Persys Solutions",
  description: "De la TPE au cabinet libéral, découvrez les structures exigeantes qui nous font confiance pour la sécurisation et le pilotage de leur parc informatique.",
};

export default function ClientsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}