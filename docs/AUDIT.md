# Audit technique — 17/12/2026

## Conditions de mesure
- Lighthouse 13.8.0, Chromium 1243 headless, profils « mobile » (Moto G Power simulé, 4G lente simulée) et « desktop ».
- Build de production (`next build` + `next start`) **servi en local** : pas de latence réseau réelle ni de CDN. Les valeurs réelles en ligne seront moins favorables, surtout le LCP mobile.
- Build mesuré avec `NEXT_PUBLIC_SITE_INDEXABLE=true` (sinon la catégorie SEO est pénalisée par le `noindex` volontaire).

## Résultats
| Page | Profil | Perf. | Access. | Bonnes pratiques | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Accueil | mobile | 99 | 100 | 100 | 100 | 0,9 s | 0 | 140 ms |
| Accueil | desktop | 100 | 100 | 100 | 100 | 0,3 s | 0 | 0 ms |
| Devis | mobile | 100 | 100 | 100 | 100 | 0,8 s | 0 | 70 ms |
| Devis | desktop | 100 | 100 | 100 | 100 | 0,2 s | 0,01 | 0 ms |
| Tarifs | mobile | 100 | 100 | 100 | 100 | 0,9 s | 0 | 80 ms |
| Tarifs | desktop | 100 | 100 | 100 | 100 | 0,2 s | 0 | 0 ms |
| Sites vitrines | mobile | 99 | 100 | 100 | 100 | 0,9 s | 0 | 100 ms |
| Sites vitrines | desktop | 100 | 100 | 100 | 100 | 0,3 s | 0 | 10 ms |
| Réalisations | mobile | 99 | 100 | 100 | 100 | 0,9 s | 0 | 100 ms |
| Réalisations | desktop | 100 | 100 | 100 | 100 | 0,3 s | 0 | 0 ms |
| Agence | mobile | 99 | 100 | 100 | 100 | 0,9 s | 0 | 100 ms |
| Agence | desktop | 100 | 100 | 100 | 100 | 0,2 s | 0 | 10 ms |

Objectifs du brief (≥ 95 partout, LCP ≤ 2,5 s, CLS ≤ 0,1) atteints **en laboratoire**. L'INP ne se mesure pas en laboratoire : le TBT (≤ 140 ms) en est l'indicateur indirect ; à confirmer avec les données terrain après mise en ligne.

## Problèmes trouvés et corrigés pendant l'audit
| Problème | Correction |
| --- | --- |
| LCP mobile 2,8 s sur les pages intérieures (titre animé depuis `opacity: 0`) | Animation par translation seule (`.hero-slide`) → 0,9 s |
| Violation CSP `unsafe-eval` sur les pages à formulaire (Zod compile ses schémas avec `new Function`) | `z.config({ jitless: true })` |
| Menu mobile limité à la hauteur de l'en-tête (le `backdrop-filter` du header crée un bloc conteneur pour `position: fixed`) | Panneau déplacé hors du `<header>` ; couvert par un test |
| Bouton « Démarrer un projet » visible sur mobile malgré `hidden` (conflit d'utilitaires `display`) | Enveloppe dédiée |
| Badge « Le plus demandé » (statistique non vérifiée, contraire au §15) | Remplacé par « Recommandé » |
| Graduations du cadran rognées sur mobile | Rayon réduit |

## Accessibilité (WCAG 2.2 AA)
Vérifié : contrastes calculés (voir `DESIGN_SYSTEM.md`), lien d'évitement, focus visible, navigation clavier (menu avec piège de focus et Échap, formulaires, FAQ native), libellés et `aria-describedby` sur tous les champs, `aria-invalid`, message global `role="status"`, `aria-current` (navigation, fil d'Ariane, étapes), un `h1` par page, `lang="fr"`, visuels décoratifs `aria-hidden`, respect de `prefers-reduced-motion`, cibles tactiles ≥ 24 px (hors liens dans le texte, exemptés).
Non vérifié : tests avec lecteurs d'écran réels et Safari iOS.

## Sécurité
Validation serveur systématique, contenus d'e-mail échappés, aucune donnée utilisateur rendue dans les pages, CSRF natif des Server Actions, anti-spam (piège, délai, débit), en-têtes de sécurité, aucun secret dans le dépôt (`.env*` ignorés), journaux sans données personnelles. `npm audit` : 0 vulnérabilité au 17/12/2026.
Limite connue : limitation de débit par instance (D-07).
