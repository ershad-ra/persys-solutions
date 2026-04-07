// Typage strict
export type LegalSection = {
  title: string;
  paragraphs: string[];
};

export type PrivacySection = {
  title: string;
  description?: string;
  list?: string[];
  footer?: string;
};

// 1. Contenu : Mentions Légales
export const MENTIONS_LEGALES = {
  title: "Mentions Légales",
  subtitle: "En vigueur au [Date de mise à jour]",
  sections: [
    {
      title: "1. Éditeur du site",
      paragraphs: [
        "Le site Persys Solutions (persys.fr) est édité par :",
        "[Nom de votre Entreprise / Prénom Nom si EI]",
        "Statut juridique : [Forme juridique, ex: Entreprise Individuelle, SASU...]",
        "Capital social : [Montant] €",
        "Siège social : [Adresse complète de l'entreprise]",
        "SIRET : [Numéro SIRET]",
        "RCS : [Ville d'immatriculation au RCS]",
        "TVA Intracommunautaire : [Numéro de TVA]"
      ]
    },
    {
      title: "2. Directeur de la publication",
      paragraphs: [
        "Le Directeur de la publication est [Votre Prénom Nom].",
        "Contact : contact@persys.fr"
      ]
    },
    {
      title: "3. Hébergement",
      paragraphs: [
        "Le site est hébergé par :",
        "[Nom de l'hébergeur, ex: Vercel Inc. / OVH]",
        "Adresse : [Adresse de l'hébergeur]",
        "Contact : [Téléphone ou email de l'hébergeur]"
      ]
    },
    {
      title: "4. Propriété intellectuelle",
      paragraphs: [
        "L'ensemble de ce site relève de la législation française et internationale sur le droit d'auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.",
        "La reproduction de tout ou partie de ce site sur un support électronique quel qu'il soit est formellement interdite sauf autorisation expresse du directeur de la publication."
      ]
    }
  ] as LegalSection[]
};

// 2. Contenu : Politique de Confidentialité
export const CONFIDENTIALITE = {
  title: "Politique de Confidentialité",
  subtitle: "Votre vie privée et la sécurité de vos données sont notre priorité.",
  introduction: "Dans le cadre de son activité de conseil et d'expertise IT, Persys Solutions est amenée à collecter et traiter des données à caractère personnel. La présente politique a pour but de vous informer sur la manière dont nous protégeons vos données, en conformité avec le Règlement Général sur la Protection des Données (RGPD).",
  sections: [
    {
      title: "1. Données collectées",
      description: "Nous collectons les données suivantes via notre formulaire de contact :",
      list: [
        "Prénom et Nom",
        "Nom de l'entreprise",
        "Adresse email professionnelle",
        "Contenu de votre message (besoin technique)"
      ]
    },
    {
      title: "2. Finalité du traitement",
      description: "Les données collectées sont utilisées exclusivement pour :",
      list: [
        "Répondre à vos demandes de contact et de diagnostic.",
        "Établir des propositions commerciales adaptées à vos besoins.",
        "Gérer la relation client dans le cadre d'un contrat de prestation."
      ]
    },
    {
      title: "3. Durée de conservation",
      description: "Vos données sont conservées pour la durée strictement nécessaire aux finalités décrites ci-dessus :",
      list: [
        "Prospects : 3 ans à compter du dernier contact émanant de votre part.",
        "Clients : Pendant la durée de la relation commerciale, puis archivées conformément aux obligations légales (ex: factures conservées 10 ans)."
      ]
    },
    {
      title: "4. Vos droits (RGPD)",
      description: "Conformément à la réglementation européenne en vigueur, vous disposez des droits suivants :",
      list: [
        "Droit d'accès et de rectification.",
        "Droit à l'effacement de vos données (« droit à l'oubli »).",
        "Droit à la limitation du traitement et à la portabilité."
      ],
      footer: "Pour exercer ces droits, vous pouvez nous contacter à : dpo@persys.fr. Vous avez également la possibilité d'introduire une réclamation auprès de la CNIL (www.cnil.fr)."
    }
  ] as PrivacySection[]
};