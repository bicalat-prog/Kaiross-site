/**
 * Offres commerciales et abonnements de maintenance.
 *
 * Les montants sont ceux proposés par la stratégie commerciale et restent
 * SOUMIS À LA VALIDATION DU FONDATEUR. Modifier un prix ici le met à jour
 * partout sur le site (accueil, page Tarifs, données structurées).
 * Aucune mention fiscale (HT/TTC, TVA) n'est publiée tant qu'elle n'est
 * pas confirmée : voir `priceNote`.
 */

export type Offer = {
  id: "essential" | "business" | "premium";
  name: string;
  priceFrom: number;
  summary: string;
  idealFor: string;
  includes: string[];
  highlighted?: boolean;
};

export type MaintenancePlan = {
  id: "care" | "growth" | "partner";
  name: string;
  monthlyFrom: number;
  summary: string;
  includes: string[];
};

export const currency = "EUR";

/** Mention affichée sous les prix. Ne pas y ajouter HT/TTC sans validation. */
export const priceNote =
  "Prix indicatifs « à partir de ». Chaque projet fait l’objet d’un devis détaillé et gratuit avant tout engagement.";

export const offers: Offer[] = [
  {
    id: "essential",
    name: "KAIROSS Essential",
    priceFrom: 490,
    summary: "Site professionnel monopage, responsive, formulaire de contact et référencement de base.",
    idealFor: "Lancer une présence en ligne crédible, rapidement.",
    includes: [
      "Site monopage conçu sur mesure",
      "Adapté au mobile, à la tablette et à l’ordinateur",
      "Formulaire de contact",
      "Référencement de base (balises, structure, indexation)",
    ],
  },
  {
    id: "business",
    name: "KAIROSS Business",
    priceFrom: 990,
    summary:
      "Site professionnel jusqu’à sept pages, design personnalisé, référencement optimisé et intégrations adaptées.",
    idealFor: "Présenter une activité en détail et générer des demandes.",
    includes: [
      "Jusqu’à sept pages",
      "Design personnalisé à votre identité",
      "Référencement optimisé page par page",
      "Intégrations adaptées (prise de rendez-vous, avis, carte…)",
    ],
    highlighted: true,
  },
  {
    id: "premium",
    name: "KAIROSS Premium",
    priceFrom: 1990,
    summary:
      "Projet avancé sur mesure ou boutique e-commerce standard, fonctionnalités spécifiques et accompagnement personnalisé.",
    idealFor: "Vendre en ligne ou déployer des fonctionnalités spécifiques.",
    includes: [
      "Site sur mesure ou boutique e-commerce standard",
      "Fonctionnalités spécifiques à votre activité",
      "Accompagnement personnalisé",
      "Architecture pensée pour évoluer",
    ],
  },
];

/**
 * Contenu des abonnements : PROPOSITION À VALIDER par le fondateur
 * (les montants viennent de la stratégie, le détail des prestations non).
 */
export const maintenancePlans: MaintenancePlan[] = [
  {
    id: "care",
    name: "Sérénité",
    monthlyFrom: 29,
    summary: "L’essentiel pour un site sûr et disponible.",
    includes: ["Mises à jour techniques et de sécurité", "Sauvegardes régulières", "Surveillance de disponibilité"],
  },
  {
    id: "growth",
    name: "Croissance",
    monthlyFrom: 79,
    summary: "Votre site évolue avec votre activité.",
    includes: ["Tout Sérénité", "Modifications de contenu courantes", "Suivi des performances et du référencement"],
  },
  {
    id: "partner",
    name: "Partenaire",
    monthlyFrom: 149,
    summary: "Un accompagnement continu et prioritaire.",
    includes: ["Tout Croissance", "Évolutions et optimisations régulières", "Interlocuteur dédié, traitement prioritaire"],
  },
];

export function formatPrice(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}
