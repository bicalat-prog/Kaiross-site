/**
 * Configuration centrale du site.
 *
 * RÈGLE : aucune information d'entreprise n'est inventée. Toute valeur
 * `null` est une information à fournir par le fondateur. Les composants
 * n'affichent pas une donnée absente (pas de faux téléphone, pas de
 * fausse adresse, pas de faux réseau social).
 * Liste à jour : docs/HANDOFF.md → « Informations à compléter ».
 */

export type SocialLink = { label: string; href: string };

/**
 * URL publique du site, par ordre de priorité :
 * 1. NEXT_PUBLIC_SITE_URL (domaine définitif, à renseigner) ;
 * 2. sur Vercel, le domaine de production fourni automatiquement
 *    (VERCEL_PROJECT_PRODUCTION_URL), pour éviter des liens canoniques,
 *    un sitemap et des images de partage pointant vers localhost ;
 * 3. localhost en développement.
 * Utilisée uniquement côté serveur (métadonnées, sitemap, données structurées).
 */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "KAIROSS",
  /** Signature de marque proposée par la stratégie (à valider). */
  tagline: "Votre ambition. Notre expertise. Votre prochain succès.",
  description:
    "KAIROSS conçoit des sites internet sur mesure, rapides et pensés pour la conversion : sites vitrines, boutiques e-commerce, refontes, référencement naturel et maintenance.",
  locale: "fr_FR",
  language: "fr",
  /** URL publique définitive. Configurable via NEXT_PUBLIC_SITE_URL (voir resolveSiteUrl). */
  url: resolveSiteUrl(),
  /**
   * Indexation par les moteurs de recherche. Désactivée par défaut pour
   * éviter qu'une prévisualisation soit indexée avant la validation
   * du fondateur. Passer NEXT_PUBLIC_SITE_INDEXABLE=true en production.
   */
  indexable: process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true",

  contact: {
    /** Adresse e-mail publique de contact — À FOURNIR. */
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
    /** Téléphone public — À FOURNIR (facultatif). */
    phone: null as string | null,
    /** Zone d’intervention telle qu’elle peut être affichée. */
    area: "France entière, à distance",
  },

  /** Réseaux sociaux réellement existants uniquement. Vide = rien n'est affiché. */
  social: [] as SocialLink[],

  /** Informations légales — voir src/config/legal.ts */
} as const;

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
