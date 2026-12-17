# AGENTS.md — règles communes aux agents travaillant sur KAIROSS

## Projet
Site commercial de l'agence digitale KAIROSS (France, français). Objectif principal : demandes de devis qualifiées. Positionnement : premium, moderne, accessible.

## Commandes
- `npm run dev` — développement
- `npm run check` — lint, types, tests unitaires, build
- `npm run build && npm run test:e2e` — tests navigateur

## Conventions
- Contenus éditoriaux dans `src/content/`, configuration dans `src/config/` : jamais de texte commercial ou de prix en dur dans les composants.
- Couleurs, typographie, durées : uniquement via les tokens de `src/app/globals.css`.
- Typographie française : espace insécable (U+00A0) avant `: ; ? ! »` et après `«`, apostrophe typographique `’`.
- Composants serveur par défaut ; `"use client"` seulement si nécessaire (interaction, état).
- Apparitions au défilement : attribut `data-reveal` (pas de composant d'animation par élément).
- Accessibilité : WCAG 2.2 AA visé ; tout nouvel élément interactif doit être utilisable au clavier avec un focus visible.
- Commits explicites, en français.

## Intégrité commerciale (non négociable)
Interdits : faux témoignages, faux avis, faux logos clients, faux chiffres, fausses certifications ou récompenses, fausses promotions, faux compteurs d'urgence, statistiques non vérifiées, promesses de résultats impossibles à garantir.

## Données et secrets
Aucune clé, aucun secret, aucune donnée personnelle dans le dépôt. Variables listées dans `.env.example`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
