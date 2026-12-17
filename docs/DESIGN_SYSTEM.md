# Design system

Source de vérité : bloc `@theme` de `src/app/globals.css`. Tailwind CSS 4 génère les utilitaires à partir de ces tokens (`bg-ink`, `text-mineral`, `text-h2`…).

## Couleurs
| Token | Valeur | Usage | Contraste |
| --- | --- | --- | --- |
| `ink` | `#08090C` | Fond principal | — |
| `surface` | `#111318` | Sections alternées | — |
| `paper` | `#F5F5F7` | Texte principal, sections claires | 18.9:1 sur ink |
| `mineral` | `#9699A3` | Texte secondaire sur fond sombre | 7.0:1 sur ink, 6.5:1 sur surface |
| `electric` | `#5267FF` | Accents graphiques (filets, repères, sélection) | non utilisé pour du texte courant |
| `electric-strong` | `#3F55F5` | Fond des boutons pleins (texte blanc) ; accents sur fond clair | 5.5:1 (blanc dessus), 5.3:1 sur paper |
| `electric-soft` | `#7B8BFF` | Texte accent sur fond sombre | 6.6:1 sur ink |
| `graphite` | `#5D606B` | Texte secondaire sur fond clair | ≥ 4.6:1 sur paper |
| `line`, `line-strong`, `line-dark` | rgba | Filets | décoratif |

Le bleu électrique d'origine ne passe pas AA en texte (4.43:1 en blanc dessus) : voir `DECISIONS.md` D-04.

## Typographie
- **Geist** (sans) pour tout le texte, **Geist Mono** pour les libellés techniques (index, étiquettes). Auto-hébergées par `next/font` : aucune requête vers Google au chargement.
- Échelle fluide (`clamp`) : `text-display` (hero), `text-h1`, `text-h2`, `text-h3`, `text-lead`, avec interlignage et approche négative intégrés.
- Utilitaire `eyebrow` : mono 12 px, capitales, espacement 0.08em.

## Grille et rythme
- Conteneur `container-site` : 88 rem max, marges fluides 20 → 48 px.
- Grille 12 colonnes ; en-têtes de section asymétriques (libellé 3 colonnes / titre 9 colonnes) ou empilés (`stacked`) dans les colonnes étroites.
- Sections : 96 px → 144 px de padding vertical. Alternance `ink` / `surface` / `paper` pour le rythme.

## Formes
Rayons quasi nuls (`2px`, `4px`) ; seuls les boutons et étiquettes sont en pilule. Les contenus sont séparés par des **filets**, pas par des cartes.

## Mouvement
| Token | Valeur |
| --- | --- |
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `--duration-fast / base / slow` | 180 / 420 / 900 ms |

- Apparitions au défilement : attribut `data-reveal` (+ `--reveal-delay`), un seul `IntersectionObserver` (`RevealObserver`). Masquage seulement si JS actif **et** pas de préférence de réduction.
- Hero : lignes du titre révélées par translation (pas d'opacité, pour le LCP) ; titres des pages intérieures : `.hero-slide`.
- Cadran Kairos (canvas) : rendu statique en mouvement réduit, pause hors écran et onglet masqué.

## Composants
| Composant | Fichier |
| --- | --- |
| `ButtonLink`, `Button` (variantes primary, secondary, ghost, *-on-paper) | `components/ui/Button.tsx` |
| `Section`, `SectionHeading` | `components/ui/Section.tsx` |
| `PageHero` (fil d'Ariane + JSON-LD) | `components/ui/PageHero.tsx` |
| Champs de formulaire accessibles | `components/forms/Fields.tsx` |
| `FaqList` (`<details>` natif) | `components/home/Faq.tsx` |
| `ProjectVisual` (6 maquettes CSS) | `components/work/ProjectVisual.tsx` |
