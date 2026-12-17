/**
 * Informations légales de l'éditeur du site.
 *
 * TOUTES ces informations doivent être fournies et validées par le
 * fondateur avant publication. Une valeur `null` s'affiche sous la forme
 * d'un encart « À compléter » clairement visible sur les pages légales.
 * Ne jamais inventer un SIRET, une forme juridique ou une adresse.
 */
export const legalConfig = {
  /** Les documents juridiques restent provisoires tant que ce drapeau est faux. */
  validated: false,
  companyName: null as string | null, // Dénomination sociale ou nom de l’entrepreneur
  legalForm: null as string | null, // EI, micro-entreprise, SASU, SARL…
  shareCapital: null as string | null, // Si société
  siret: null as string | null,
  rcsOrRm: null as string | null, // RCS / RNE / Répertoire des métiers
  vatNumber: null as string | null, // N° TVA intracommunautaire, ou mention d’exonération
  address: null as string | null,
  publicationDirector: null as string | null,
  email: null as string | null,
  phone: null as string | null,
  host: {
    /**
     * Hébergeur PRESSENTI (Vercel), non confirmé : tant que `confirmed` est faux,
     * les pages légales affichent « À compléter » au lieu de ces informations.
     */
    name: "Vercel Inc.",
    address: "440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis",
    website: "https://vercel.com",
    confirmed: false,
  },
  lastUpdated: "2026-12-17",
} as const;
