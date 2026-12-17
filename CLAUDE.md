# Consignes pour Claude Code — KAIROSS

Lire d'abord `AGENTS.md` (règles communes à tous les agents), puis `docs/HANDOFF.md` (état actuel).

## Rôle
Claude Code est responsable de l'architecture, du développement, de l'intégration, de l'optimisation technique et de la maintenance. ChatGPT est responsable de la stratégie, du marketing, de la direction artistique, du copywriting, du cahier des charges et de l'audit indépendant. Le fondateur prend les décisions finales.

## Règles impératives
- Aucune dépense, aucun abonnement, aucune publication définitive sans autorisation du fondateur.
- Ne jamais inventer : clients, témoignages, avis, chiffres, récompenses, SIRET, adresse, téléphone, réseaux sociaux.
- Les projets de démonstration portent toujours le label « Concept ».
- Ne jamais simuler l'envoi réussi d'un formulaire.
- Les documents stratégiques de ChatGPT font référence : ne pas les remplacer silencieusement, signaler toute incohérence.
- Ne jamais pousser sur la branche de production sans autorisation.
- Après chaque phase importante : mettre à jour `docs/HANDOFF.md`.

## Avant de livrer
`npm run check` puis `npm run build && npm run test:e2e`. Ne jamais déclarer un test réussi s'il n'a pas été exécuté.

## Next.js 16
Cette version diffère des connaissances d'entraînement : consulter `node_modules/next/dist/docs/` avant d'utiliser une API (Cache Components activé : les API de requête doivent être sous `<Suspense>`, pas de `Date.now()` au rendu serveur).
