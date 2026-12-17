# Architecture

```
src/
├── app/                    Routes (App Router) — toutes prérendues statiquement
│   ├── layout.tsx          Polices, en-tête, pied, lien d'évitement, JSON-LD organisation
│   ├── page.tsx            Accueil (assemble components/home/*)
│   ├── actions.ts          Server Actions : submitQuote, submitContact
│   ├── services/…          Index + 5 pages (via components/services/ServicePage)
│   ├── tarifs, realisations, agence, devis, contact
│   ├── mentions-legales, confidentialite, cookies
│   ├── not-found.tsx       404
│   ├── sitemap.ts, robots.ts, icon.svg
│   └── globals.css         Design tokens + styles de base
├── components/
│   ├── layout/             Header (client : menu mobile), Footer, Logo
│   ├── ui/                 Button, Section, PageHero, RevealObserver
│   ├── home/               Sections de l'accueil (réutilisées ailleurs)
│   ├── services/           Gabarit de page service
│   ├── work/               Visuels et légendes des concepts
│   ├── forms/              QuoteForm, ContactForm, champs, statut
│   └── legal/              Gabarit de document juridique
├── config/                 site, legal, offers, navigation (données modifiables)
├── content/                Textes : services, projets, FAQ, méthode, différenciation
└── lib/                    validation (zod), mailer, rate-limit, seo, cn
tests/
├── unit/                   Vitest : validation, limitation, Server Actions
└── e2e/                    Playwright : pages, navigation, formulaires
```

## Principes
- **Séparation contenu / présentation** : les composants ne contiennent pas de prix ni de textes commerciaux réutilisés ; tout passe par `config/` et `content/`.
- **Serveur par défaut** : seuls `Header`, `KairosDial`, `RevealObserver` et les formulaires sont des composants client.
- **Prérendu total** : aucune API de requête dans le rendu ; `headers()` n'est lu que dans les Server Actions. Résultat : 20 routes statiques.
- **Cache Components + Partial Prefetching** activés (configuration recommandée par Next.js 16.5).

## Flux d'une demande de devis
1. `QuoteForm` (client) valide chaque étape avec `quoteStepSchemas` (zod).
2. Envoi via `submitQuote` (Server Action, protection CSRF native de Next.js par contrôle d'origine).
3. Serveur : champ piège + durée minimale 3 s mesurée par le navigateur (`elapsed`, D-14) + limitation 5 envois / 10 min / IP (mémoire bornée) → revalidation zod complète.
4. `sendLeadEmail` (API HTTP Resend, contenu échappé) si `RESEND_API_KEY`, `LEADS_TO_EMAIL`, `LEADS_FROM_EMAIL` sont définis ; sinon erreur explicite `unconfigured`.
5. Retour à `useActionState` : succès réel, erreurs de champs (retour à l'étape fautive) ou message d'erreur. La saisie est conservée en cas d'échec.

Sans JavaScript : toutes les étapes s'affichent, validation native du navigateur, envoi classique vers la même action.

## Sécurité
En-têtes définis dans `next.config.ts` : CSP sans script tiers (`'unsafe-inline'` requis par Next sans nonce, `'unsafe-eval'` en dev seulement), HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP. `X-Powered-By` désactivé. Zod en mode `jitless` (pas de `new Function`).
