# SEO

## Mis en place
| Élément | Implémentation |
| --- | --- |
| Métadonnées propres à chaque page | `buildMetadata()` (`src/lib/seo.tsx`) : titre, description, canonique, Open Graph, Twitter |
| Modèle de titre | `%s — KAIROSS` (layout) |
| Balises sémantiques | `header`, `nav`, `main`, `section[aria-labelledby]`, `article`, `footer`, `figure` |
| Hiérarchie des titres | un seul `h1` par page (vérifié par les tests), `h2` par section, `h3` par élément |
| Sitemap | `/sitemap.xml` (`src/app/sitemap.ts`) |
| Robots | `/robots.txt` — **bloquant par défaut** (D-09) |
| Canoniques | absolues, basées sur `NEXT_PUBLIC_SITE_URL` |
| Données structurées | `ProfessionalService` (uniquement des informations vraies), `BreadcrumbList` sur les pages intérieures, `Service` sur les pages services, `FAQPage` sur l'accueil, les services et les tarifs |
| Images | aucune image matricielle : visuels en CSS/SVG/canvas |
| Polices | auto-hébergées, `display: swap`, mono non préchargée |
| JavaScript | pages statiques, composants serveur par défaut |
| Maillage interne | en-tête, pied de page complet, liens croisés entre services, CTA vers devis/tarifs sur chaque page, fil d'Ariane |

## À faire avant / après la mise en ligne
- Définir `NEXT_PUBLIC_SITE_URL` (domaine définitif) et `NEXT_PUBLIC_SITE_INDEXABLE=true`.
- Image Open Graph dédiée (aujourd'hui : aucune image de partage) — à produire avec la direction artistique.
- Déclarer le site dans Google Search Console et soumettre le sitemap.
- Créer la fiche d'établissement Google si l'activité le permet, avec des informations identiques au site.
- Enrichir les données structurées (`address`, `telephone`, `sameAs`) dès que les informations réelles existent (`src/config/site.ts`).
- Pages locales : seulement si elles apportent un contenu réellement distinct (pas de pages « ville » dupliquées).
