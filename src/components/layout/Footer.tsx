import Link from "next/link";
import { NAV_LINKS, FOOTER_LEGAL_LINKS } from "@/constants/navigation";

// Composant SVG reprenant exactement l'esthétique "Line" de Lucide-React
const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-persys-dark py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Colonne 1 : Identité de Marque */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3 group w-fit">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-persys-blue to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                PS
              </div>
              <span className="text-lg font-semibold text-slate-100 group-hover:text-white transition-colors">
                Persys Solutions
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              L'architecture système & réseau au service des entrepreneurs.
            </p>
            <a 
              href="https://www.linkedin.com/in/ershad-ramezani/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-2 w-10 h-10 rounded-full glass-card flex items-center justify-center text-slate-400 hover:text-persys-blue hover:border-persys-blue/30 transition-all group"
              aria-label="Profil LinkedIn de l'expert"
            >
              <LinkedinIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
          </div>

          {/* Colonne 2 : Navigation Stratégique */}
          <div>
            <h3 className="text-slate-100 font-semibold mb-6">Navigation Stratégique</h3>
            <ul className="flex flex-col gap-3">
              <li><Link href="/tech" className="text-sm text-slate-400 hover:text-persys-blue transition-colors">L'expertise (Persys'Tech)</Link></li>
              <li><Link href="/vision" className="text-sm text-slate-400 hover:text-persys-blue transition-colors">La méthode (Persys'Vision)</Link></li>
              <li><Link href="/tance" className="text-sm text-slate-400 hover:text-persys-blue transition-colors">L'accompagnement (Persys'Tance)</Link></li>
              {/* NOUVEAU LIEN AJOUTÉ ICI */}
              <li><Link href="/expert" className="text-sm text-slate-400 hover:text-persys-blue transition-colors">L'Architecte (L'Expert)</Link></li>
              <li><Link href="#" className="text-sm text-slate-400 hover:text-persys-blue transition-colors mt-2">Votre Espace Client</Link></li>
            </ul>
          </div>

          {/* Colonne 3 : Contact & Légal */}
          <div>
            <h3 className="text-slate-100 font-semibold mb-6">Contact & Légal</h3>
            <ul className="flex flex-col gap-3 text-sm text-slate-400">
              <li className="flex flex-col gap-1 mb-2">
                <span>Basé en Occitanie</span>
                <span className="text-persys-blue font-medium">Interventions sur site et à distance.</span>
              </li>
              
              {FOOTER_LEGAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href} 
                    className="text-slate-500 hover:text-persys-blue transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Barre de Copyright & Statut Juridique */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} Persys Solutions. Tous droits réservés.</p>
          <p className="font-medium text-slate-600">Persys Solutions est une Entreprise Individuelle (EI).</p>
        </div>
      </div>
    </footer>
  );
}