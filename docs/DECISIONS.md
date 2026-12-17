# Journal des décisions techniques

Format : contexte → décision → justification. Les décisions marquées **[à valider]** attendent le fondateur ou ChatGPT.

### D-01 — Next.js 16.5 avec Cache Components et Partial Prefetching
Version stable la plus récente au 17/12/2026 ; configuration recommandée par la documentation embarquée. Toutes les pages sont statiques (performance, coût d'hébergement nul en calcul).

### D-02 — Animations : CSS + un seul IntersectionObserver ; Motion pour le menu mobile
Le brief privilégie Motion. L'utiliser pour chaque apparition aurait ajouté du JavaScript et rendu le contenu invisible sans JS (styles inline `opacity: 0` au rendu serveur). Choix : apparitions en CSS (`data-reveal`) masquées uniquement si JS actif et sans préférence de réduction ; Motion (chargé via `LazyMotion` + `m`) pour le menu mobile, où l'animation de sortie (`AnimatePresence`) apporte une vraie valeur.

### D-03 — Visuel du hero : cadran « Kairos » en canvas
Élément original démontrant la maîtrise technique et racontant le nom (« le moment opportun »). Un seul `<canvas>` (pas de centaines de nœuds SVG), plafonné à 2× DPR, suspendu hors écran / onglet masqué, statique en mouvement réduit, `aria-hidden`. Coût mesuré : TBT mobile ≤ 140 ms en laboratoire.

### D-04 — Dérivés accessibles du bleu électrique **[à valider]**
`#5267FF` avec texte blanc = 4.43:1 (< 4.5 AA). Ajout de `#3F55F5` (boutons, 5.5:1) et `#7B8BFF` (texte accent sur noir, 6.6:1). La couleur d'origine reste utilisée pour les accents graphiques.

### D-05 — Projets de démonstration en HTML/CSS plutôt qu'en images
Six maquettes composées en CSS (unités de conteneur) : nettes à toute résolution, ~0 Ko d'images, faciles à modifier, et sans risque de droits sur des photos. Label « Concept » systématique + avertissement sur la page Réalisations.

### D-06 — Envoi des demandes : Resend via API HTTP, désactivé par défaut **[à valider]**
Aucune dépendance ajoutée (simple `fetch`). Offre gratuite suffisante pour le volume attendu, **mais aucun compte n'a été créé** (aucune dépense ni inscription sans autorisation). Sans configuration, les formulaires renvoient une erreur explicite : prérequis bloquant avant publication. Alternatives possibles : Brevo (français), Postmark, SMTP de l'hébergeur e-mail.

### D-07 — Limitation de débit en mémoire
Mémoire bornée à 5 000 clés (éviction des expirées puis des moins récemment vues). Suffisant pour démarrer ; sur Vercel, chaque instance a sa propre mémoire (limite « au mieux »). Évolution possible : Upstash Redis si des abus sont constatés. Le champ piège et le délai minimal restent actifs dans tous les cas.

### D-08 — CSP avec `'unsafe-inline'` pour les scripts
Un nonce imposerait le rendu dynamique de chaque page (perte du statique). Le risque est limité : aucun contenu utilisateur n'est rendu, aucun script tiers n'est autorisé (`script-src 'self'`), `object-src 'none'`, `base-uri 'self'`, `frame-ancestors 'none'`.

### D-09 — Indexation désactivée par défaut
`robots.txt` et la balise `robots` interdisent l'indexation tant que `NEXT_PUBLIC_SITE_INDEXABLE` n'est pas `true`, pour qu'aucune prévisualisation ne soit indexée avant validation.

### D-10 — Pas de bandeau cookies
Aucun cookie ni traceur n'est déposé (polices auto-hébergées, pas d'analytics, pas de contenu tiers). Un module de consentement serait obligatoire si un outil de mesure soumis à consentement est ajouté.

### D-11 — FAQ en `<details>` natif
Accessible au clavier et aux lecteurs d'écran sans JavaScript, zéro coût de performance.

### D-12 — Polices Geist / Geist Mono
Grotesque contemporaine de grande qualité, excellente couverture des accents français, variable (un seul fichier). La singularité vient de la composition (grilles asymétriques, index mono, filets) plutôt que d'une police fantaisie. **[à valider par la direction artistique]**

### D-13 — Pages services statiques plutôt qu'une route dynamique
Cinq fichiers de 15 lignes appelant un gabarit commun : plus simple qu'un segment `[slug]` (pas de `params` asynchrones à placer sous Suspense), même maintenabilité.

### D-14 — Anti-robots : durée mesurée par le navigateur
Le contrôle de durée minimale (3 s) s’appuie sur une durée calculée côté navigateur avec `performance.now()` (horloge monotone), envoyée dans le champ `elapsed`. Comparer un horodatage de l’appareil à l’heure du serveur rejetait à tort les visiteurs dont l’horloge était décalée. Un robot peut falsifier cette durée, comme il pouvait falsifier l’horodatage : le champ piège et la limitation de débit restent les protections principales.

### D-15 — Navigation de repli sans JavaScript
Le menu mobile dépend de JavaScript. Sans JS (classe `.js` absente de `<html>`), les liens sont affichés directement sous la barre d’en-tête, le bouton menu est masqué et l’en-tête n’est plus fixe pour ne pas recouvrir le contenu.
