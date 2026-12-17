# KAIROSS — site officiel

Site commercial de l'agence digitale KAIROSS : création de sites vitrines, boutiques e-commerce, refonte, référencement naturel et maintenance. Objectif principal : générer des demandes de devis qualifiées.

> **Statut : prévisualisation, non publiée.** Avant toute mise en ligne définitive : validation du fondateur, audit indépendant (ChatGPT) et levée des prérequis listés dans [`docs/HANDOFF.md`](docs/HANDOFF.md).

## Stack

| Outil | Version | Rôle |
| --- | --- | --- |
| Next.js (App Router, Cache Components) | 16.5 | Framework, prérendu statique, Server Actions |
| React | 19.3 | Interface |
| TypeScript (strict) | 5 | Typage |
| Tailwind CSS | 4.3 | Styles, design tokens (`src/app/globals.css`) |
| Motion | 15 | Animations du menu mobile (chargement différé `LazyMotion`) |
| Lucide | 1.x | Icônes |
| Zod | 4 | Validation partagée client / serveur |
| Vitest / Playwright | 5 / 1.63 | Tests unitaires / navigateur |

Hébergement prévu : Vercel (à confirmer, aucun abonnement souscrit).

## Démarrage

```bash
npm install
cp .env.example .env.local   # puis renseigner les valeurs
npm run dev                  # http://localhost:3000
```

## Scripts

| Commande | Effet |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` / `npm start` | Build de production / serveur de production |
| `npm run lint` | ESLint (règles Next.js + TypeScript) |
| `npm run typecheck` | Génère les types de routes puis `tsc --noEmit` |
| `npm test` | Tests unitaires (Vitest) |
| `npm run test:e2e` | Tests navigateur (Playwright, nécessite `npm run build` avant) |
| `npm run check` | lint + types + tests unitaires + build |

## Où modifier quoi

| Besoin | Fichier |
| --- | --- |
| Prix des offres et de la maintenance | `src/config/offers.ts` |
| Coordonnées, réseaux sociaux, URL | `src/config/site.ts` (+ variables d'environnement) |
| Mentions légales (SIRET, adresse…) | `src/config/legal.ts` |
| Textes des services, FAQ, méthode | `src/content/*.ts` |
| Projets de démonstration | `src/content/projects.ts` + `src/components/work/ProjectVisual.tsx` |
| Couleurs, typographie, animations | `src/app/globals.css` (bloc `@theme`) |
| Navigation | `src/config/navigation.ts` |

## Documentation

- [`docs/HANDOFF.md`](docs/HANDOFF.md) — état d'avancement, informations à fournir, questions ouvertes
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — organisation du code
- [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) — tokens, typographie, composants
- [`docs/DECISIONS.md`](docs/DECISIONS.md) — décisions techniques justifiées
- [`docs/TESTS.md`](docs/TESTS.md) · [`docs/AUDIT.md`](docs/AUDIT.md) · [`docs/SEO.md`](docs/SEO.md) · [`docs/ROADMAP.md`](docs/ROADMAP.md)
- [`docs/STRATEGIE.md`](docs/STRATEGIE.md) · [`docs/BRANDING.md`](docs/BRANDING.md) · [`docs/CAHIER_DES_CHARGES.md`](docs/CAHIER_DES_CHARGES.md) — synthèses provisoires du Master Prompt, à remplacer par les documents de référence
