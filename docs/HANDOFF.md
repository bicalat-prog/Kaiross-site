# Rapport de transmission — Phases 1 à 11

**Date :** 17/12/2026 · **Branche :** `claude/festive-ride-qnwd97` · **Auteur :** Claude Code
**Statut :** prévisualisation complète, **non publiée**. Rien n'a été déployé, aucun compte n'a été créé, aucune dépense engagée.

---

## 1. Objectif de la phase
Construire de zéro le site commercial KAIROSS selon le Master Prompt v1.0 : architecture, design system, 16 pages, système de demande de devis, SEO, accessibilité, sécurité, tests et documentation.

## 2. Travail réellement effectué
- **Phase 1 — Inspection** : dépôt vide (README seul), Node 22, aucun document stratégique ChatGPT présent.
- **Phases 2-3 — Architecture et design system** : Next.js 16.5 (App Router, Cache Components), TypeScript strict, Tailwind 4 ; tokens centralisés dans `src/app/globals.css` ; contrastes calculés.
- **Phases 4-5 — Composants et accueil** : 10 sections conformes au §08, dont un visuel original : le **cadran « Kairos »** interactif (canvas).
- **Phase 6 — Pages secondaires** : Services + 5 pages dédiées, Tarifs, Réalisations, Agence (« À propos »), Devis, Contact, Mentions légales, Confidentialité, Cookies, 404.
- **Phase 7 — Conversion** : devis en 3 étapes et formulaire de contact (validation client + serveur, anti-spam, anti double envoi, gestion d'erreurs, saisie conservée, amélioration progressive sans JS).
- **Phase 8 — Responsive** : 7 largeurs de 320 à 1920 px vérifiées automatiquement.
- **Phases 9-10 — Tests et corrections** : 21 tests unitaires, 50 tests navigateur, Lighthouse ; 6 anomalies trouvées et corrigées (voir `AUDIT.md`).
- **Phase 11 — Documentation** : README, AGENTS, CLAUDE, `.env.example`, 12 documents dans `docs/`.

### Améliorations du 18/12/2026 (branche `claude/ameliorations-site`)
- **Titre de l'accueil** : les mots se collaient (« passimplement », « sites.Nous », « construisonsvotre ») quand les animations sont réduites, et dans le texte lu par les lecteurs d'écran et les moteurs de recherche. Corrigé (`Hero.tsx`, `globals.css`), test ajouté pour les deux modes.
- **Image de partage** : `src/app/opengraph-image.tsx` génère au build une image 1200 × 630 (titre du hero + cadran), déclarée sur toutes les pages via `buildMetadata` (`src/lib/seo.tsx`). Test ajouté. Le texte de l'image reprend le titre du hero : à modifier aux deux endroits.
- **Étiquette « Concept »** : un séparateur lu uniquement par les lecteurs d'écran évite la lecture « ConceptArchitecture ».

### Relecture complète du code (19/12/2026, même branche)
Tout `src/` relu ligne par ligne, puis audit automatique d'accessibilité (axe-core, 16 pages × bureau/mobile). Corrections :
- **Anti-spam des formulaires** (`actions.ts`, `useFormStart.ts`, `Fields.tsx`) : l'heure du visiteur était comparée à celle du serveur. Une horloge de téléphone ou d'ordinateur en avance bloquait **tous** ses envois. La durée de remplissage est désormais mesurée dans le navigateur (horloge monotone) et seule cette durée est transmise.
- **Objet des e-mails** (`mailer.ts`) : retours à la ligne et caractères de contrôle saisis dans « Entreprise » ou « Nom » retirés (un en-tête multiligne aurait fait échouer l'envoi chez le prestataire).
- **Menu mobile** (`Header.tsx`) : ouvert puis passage en largeur bureau (rotation de tablette, fenêtre agrandie), le défilement de la page restait bloqué. Le menu se ferme maintenant automatiquement.
- **Prix en dur** : la description Google de `/tarifs` et deux réponses de la FAQ répétaient les montants à la main ; elles sont maintenant calculées depuis `src/config/offers.ts`.
- **URL publique** (`site.ts`, `next.config.ts`) : sur Vercel, repli automatique sur le domaine de production si `NEXT_PUBLIC_SITE_URL` est oublié ; avertissement au build sinon (évite canoniques, sitemap et images de partage en `localhost`).
- **Filet de sécurité d'affichage** (`layout.tsx`, `RevealObserver.tsx`) : si le JavaScript du site ne se charge pas, le contenu masqué en attendant l'animation réapparaît après 4 s au lieu de rester invisible.
- **Typographie** : 13 espaces insécables manquantes devant « : ; ? » (vérifiées sur le texte affiché), titre « L’agence ».
- **Date des pages légales** : fuseau UTC fixé (sinon affichage de la veille sur un serveur réglé à l'heure américaine).
- **Cadran** : redessiné une fois sa police chargée.
- **Maquettes Garage Lumen et Terre & Grès** : la bande jaune et l'étiquette « Panier » masquaient des liens du menu.
- Tests ajoutés : anti-spam (durée invalide, sans JavaScript), objet d'e-mail, menu mobile → bureau, contenu visible sans JavaScript.

**Non modifié, à décider :** mises à jour mineures disponibles (Next.js 16.5.3, Tailwind 4.3.5, Playwright 1.66) ; en-tête HSTS avec `includeSubDomains; preload` à confirmer selon le domaine retenu (impose HTTPS à tous les sous-domaines).

## 3. Fichiers créés
Tout le dépôt hors `README.md` (réécrit). Organisation détaillée : `docs/ARCHITECTURE.md`.
Points d'entrée de modification : `src/config/offers.ts` (prix), `src/config/site.ts` (coordonnées), `src/config/legal.ts` (mentions), `src/content/*.ts` (textes).

## 4. Décisions techniques
13 décisions justifiées dans `docs/DECISIONS.md`. Les plus importantes :
- Pages 100 % statiques (performance maximale, hébergement simple).
- Animations en CSS + un seul observer ; Motion réservé au menu mobile (D-02).
- Dérivés accessibles du bleu électrique (D-04) — **à valider**.
- Envoi des demandes via Resend, **désactivé tant que non configuré** (D-06) — **à valider**.
- Site non indexable par défaut (D-09). Aucun cookie, donc pas de bandeau (D-10).

## 5. Tests exécutés
| Vérification | Résultat |
| --- | --- |
| `npm run lint` | ✅ 0 erreur |
| `npm run typecheck` | ✅ |
| `npm test` (Vitest) | ✅ 24/24 (au 19/12/2026) |
| `npm run build` | ✅ 20 routes statiques |
| `npm run test:e2e` (Playwright, bureau + mobile) | ✅ 59 réussis, 5 non applicables à l'appareil (au 19/12/2026) |
| Balayage 16 URL × 7 largeurs | ✅ aucun débordement, aucune erreur console |
| Lighthouse (6 pages × 2 profils) | ✅ 99-100 partout (voir § 6) |
| `npm audit` | ✅ 0 vulnérabilité |

## 6. Résultats mesurés
Lighthouse en laboratoire, serveur local (conditions détaillées dans `AUDIT.md`) : Performance 99-100, Accessibilité 100, Bonnes pratiques 100, SEO 100 ; LCP mobile ≤ 0,9 s ; CLS ≤ 0,01 ; TBT ≤ 140 ms.
**Ce sont des mesures de laboratoire, pas des résultats en production.** À remesurer sur l'URL réelle.

## 7. Problèmes identifiés / limites
- **Bloquant publication :** les formulaires ne transmettent rien tant que le service d'envoi n'est pas configuré (refus explicite affiché à l'utilisateur, conformément au §09).
- **Bloquant publication :** informations légales absentes (encarts « À compléter » visibles sur les pages légales).
- Limitation de débit par instance serverless (D-07).
- Non testé : lecteurs d'écran réels, Safari / Firefox, appareils physiques, envoi d'e-mail réel.

## 8. Fonctionnalités restantes
- Conditions contractuelles (CGV de prestation) : contenu juridique à fournir.
- Logo définitif (l'actuel est une proposition technique).
- Phase 12 : déploiement d'une prévisualisation, **sur autorisation**.

## 9. Informations à compléter par le fondateur
| Information | Où |
| --- | --- |
| Dénomination, forme juridique, capital, adresse, SIRET, immatriculation, TVA, directeur de publication, e-mail, téléphone | `src/config/legal.ts` |
| E-mail public de contact, téléphone (facultatif), réseaux sociaux réels | `.env` (`NEXT_PUBLIC_CONTACT_EMAIL`) et `src/config/site.ts` |
| Domaine définitif | `NEXT_PUBLIC_SITE_URL` |
| Boîte de réception des demandes + expéditeur vérifié + clé API | `LEADS_TO_EMAIL`, `LEADS_FROM_EMAIL`, `RESEND_API_KEY` |
| Hébergeur confirmé | `src/config/legal.ts` → `host.confirmed` |

## 10. Questions nécessitant une décision
1. **Service d'envoi des demandes** : Resend (proposé, offre gratuite) ou autre ? Création du compte à faire par le fondateur ou sur autorisation.
2. **Hébergement** : Vercel confirmé ? (offre gratuite « Hobby » réservée à un usage non commercial : un site d'agence relève a priori de l'offre payante **Pro** — dépense à autoriser, ou choisir un autre hébergeur.)
3. **Prix** : les trois offres et les trois abonnements sont-ils validés ? Prix HT ou TTC ? (aucune mention fiscale publiée pour l'instant).
4. **Contenu des formules de maintenance** (Sérénité / Croissance / Partenaire) : proposition à valider ou remplacer.
5. **Engagements affichés** à confirmer : « devis gratuit et sans engagement », « rien n'est facturé avant votre accord écrit », « votre nom de domaine et vos contenus vous appartiennent ».
6. **Couleurs** : accepter les dérivés `#3F55F5` / `#7B8BFF` pour l'accessibilité (D-04) ?
7. **Nom** : l'interprétation « Kairos = le moment opportun » (page Agence, hero) correspond-elle à l'intention ?
8. **Zone d'intervention** affichée : « France entière, à distance » — exact ?

## 11. Incohérences signalées (Master Prompt)
- Le bleu `#5267FF` ne permet pas un texte blanc conforme AA (4.43:1) alors que le §13 vise WCAG 2.2 AA → dérivés introduits (D-04).
- Le §08 nomme l'entrée de menu « Agence » et le §07 la page « À propos » : une seule page `/agence`, intitulée « Agence ».
- KAIROSS Premium inclut une « boutique e-commerce standard » dès 1 990 € : les coûts récurrents (plateforme, paiement) sont annoncés comme distincts dans la FAQ e-commerce — à confirmer commercialement.
- Le §14 demande des « conditions contractuelles pertinentes » mais aucune page n'est prévue au §07 : à trancher (page CGV ou conditions jointes au devis).

## 12. Éléments à transmettre à ChatGPT pour audit
- Ce rapport + `docs/DECISIONS.md`, `docs/AUDIT.md`, `docs/BRANDING.md`.
- Tous les textes sont dans `src/content/*.ts`, `src/config/offers.ts` et les pages `src/app/**/page.tsx` : relecture copywriting souhaitée, en particulier les titres du hero et des sections, la FAQ, la page Agence.
- Captures d'écran bureau / mobile : à générer depuis la prévisualisation une fois déployée (ou localement via `npm run build && npm start`).
- Points sur lesquels un avis est attendu : direction artistique (Geist, rythme sombre/clair, cadran), noms des formules de maintenance, documents `STRATEGIE.md`, `BRANDING.md`, `CAHIER_DES_CHARGES.md` à remplacer par les versions de référence.
