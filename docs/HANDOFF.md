# Rapport de transmission — Phases 1 à 11 + correctifs d’audit

## Mise à jour du 17/12/2026 — correctifs issus de l’audit ChatGPT
Le patch de ChatGPT (`KAIROSS-correctifs.patch`) n’a pas été transmis à Claude Code. Seul `AGENTS.md` est arrivé, identique à la version du dépôt. Les six problèmes décrits ont été **vérifiés dans le code, confirmés, puis corrigés par Claude Code** :

| Problème signalé | Correctif |
| --- | --- |
| Faux refus anti-spam si l’horloge du téléphone est décalée | Le navigateur mesure lui-même la durée passée sur le formulaire (horloge monotone `performance.now`) et l’envoie (`elapsed`). Plus aucune comparaison entre l’heure de l’appareil et celle du serveur |
| Focus pas toujours sur le premier champ à corriger | `focusFirstInvalid` : premier champ invalide dans l’ordre d’affichage, aussi après une erreur renvoyée par le serveur |
| Navigation mobile inaccessible sans JavaScript | Liens affichés directement sous l’en-tête quand JS est absent, bouton menu masqué, en-tête remis dans le flux pour ne rien recouvrir |
| Défilement bloqué si on passe en largeur bureau menu ouvert | Le menu se ferme au passage au point de rupture `lg` (64rem), ce qui libère le défilement |
| Hébergeur pressenti présenté comme confirmé | Mentions légales et confidentialité affichent « À compléter » tant que `host.confirmed` est faux |
| Compteur anti-spam pouvant croître sans limite | Plafond strict de 5 000 clés : éviction des clés expirées puis des moins récemment vues |

Tests : 26 tests unitaires réussis (contre 21), 58 tests navigateur réussis (contre 50) et 4 non applicables à l’appareil, dont de nouveaux tests pour chaque correctif. Si ChatGPT renvoie le patch, une comparaison point par point reste possible.

---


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
| `npm test` (Vitest) | ✅ 26/26 |
| `npm run build` | ✅ 20 routes statiques |
| `npm run test:e2e` (Playwright, bureau + mobile) | ✅ 58 réussis, 4 non applicables à l'appareil |
| Balayage 16 URL × 7 largeurs | ✅ aucun débordement, aucune erreur console |
| Lighthouse (6 pages × 2 profils) | ✅ 99-100 partout (voir § 6) |
| `npm audit` | ✅ 0 vulnérabilité |

## 6. Résultats mesurés
Lighthouse en laboratoire, serveur local (conditions détaillées dans `AUDIT.md`) : Performance 99-100, Accessibilité 100, Bonnes pratiques 100, SEO 100 ; LCP mobile ≤ 0,9 s ; CLS ≤ 0,01 ; TBT ≤ 140 ms.
**Ce sont des mesures de laboratoire, pas des résultats en production.** À remesurer sur l'URL réelle.

## 7. Problèmes identifiés / limites
- **Bloquant publication :** les formulaires ne transmettent rien tant que le service d'envoi n'est pas configuré (refus explicite affiché à l'utilisateur, conformément au §09).
- **Bloquant publication :** informations légales absentes (encarts « À compléter » visibles sur les pages légales).
- Limitation de débit par instance serverless, mémoire bornée (D-07).
- Pas d'image Open Graph.
- Non testé : lecteurs d'écran réels, Safari / Firefox, appareils physiques, envoi d'e-mail réel.

## 8. Fonctionnalités restantes
- Conditions contractuelles (CGV de prestation) : contenu juridique à fournir.
- Image de partage Open Graph.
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
