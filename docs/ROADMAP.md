# Feuille de route

## Phase actuelle — prévisualisation (terminée)
Phases 1 à 11 du Master Prompt réalisées. Phase 12 (prévisualisation pour validation) : en attente d'un déploiement autorisé par le fondateur.

## Avant publication (bloquant)
1. Fournir les informations légales (`src/config/legal.ts`) et valider les trois documents juridiques.
2. Choisir et configurer le service d'envoi des demandes (D-06) — sinon les formulaires refusent l'envoi.
3. Valider les prix et le détail des formules de maintenance (`src/config/offers.ts`).
4. Valider les réponses de la FAQ qui engagent l'entreprise (propriété, paiement, devis gratuit).
5. Audit indépendant ChatGPT + corrections.
6. Domaine définitif, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_INDEXABLE=true`.

## Juste après la mise en ligne
- Image Open Graph, Search Console, fiche d'établissement.
- Mesure d'audience respectueuse (si souhaitée) : privilégier une solution exemptée de consentement (configuration CNIL) pour éviter un bandeau.
- Remplacer les concepts par de vraies réalisations dès que des clients l'autorisent (avec leur accord écrit).

## Évolutions envisageables (selon besoin réel)
- Pages de détail par concept ou par réalisation (études de cas).
- Témoignages **réels et vérifiables** uniquement.
- Limitation de débit partagée (Upstash) si abus constatés.
- Blog / ressources si une stratégie de contenu est définie par ChatGPT.
