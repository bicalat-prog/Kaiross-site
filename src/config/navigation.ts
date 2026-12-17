export type NavItem = { label: string; href: string };

/** Navigation principale (conforme au brief : Services, Réalisations, Tarifs, Agence). */
export const mainNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Agence", href: "/agence" },
];

export const primaryCta: NavItem = { label: "Démarrer un projet", href: "/devis" };

export const legalNav: NavItem[] = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Confidentialité", href: "/confidentialite" },
  { label: "Cookies", href: "/cookies" },
];
