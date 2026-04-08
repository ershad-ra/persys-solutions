import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Persys'Vision | Conseil Stratégique & Gouvernance IT",
  description: "Audit de l'existant, conception de schéma directeur et rôle de DSI à temps partagé pour transformer votre informatique en levier de croissance.",
};

export default function VisionLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}