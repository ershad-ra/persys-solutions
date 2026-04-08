import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Persys'Tance | MCO & Support Informatique Proactif",
  description: "Monitoring 24/7, maintenance préventive et support technique de haut niveau (N2/N3) pour assurer la continuité de votre activité sans interruption.",
};

export default function TanceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}