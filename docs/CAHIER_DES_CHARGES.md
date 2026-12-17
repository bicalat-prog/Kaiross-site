# Cahier des charges — synthèse et état de couverture

> **Statut : synthèse du Master Prompt v1.0**, à remplacer par le cahier des charges de ChatGPT. La colonne « État » reflète le dépôt au 17/12/2026.

| Exigence (section du Master Prompt) | État |
| --- | --- |
| §06 Next.js App Router, React, TypeScript strict, Tailwind, Motion, Lucide | ✅ |
| §06 Pas de service externe sans fonctionnalité réelle | ✅ (seul Resend, optionnel, pour l'envoi des demandes) |
| §07 16 pages (accueil, services + 5 pages, tarifs, réalisations, à propos, devis, contact, 3 pages légales, 404) | ✅ |
| §08 Accueil : 10 sections | ✅ |
| §09 Formulaire de devis multi-étapes, validation client + serveur, anti-spam, anti double envoi, aucun succès simulé | ✅ — **envoi réel bloqué tant que Resend n'est pas configuré** |
| §10 Animations respectant `prefers-reduced-motion`, contenu accessible sans animation | ✅ |
| §11 Responsive 320 → 1920 px sans débordement | ✅ (vérifié automatiquement) |
| §12 SEO technique, objectifs Lighthouse ≥ 95 | ✅ en laboratoire (voir `AUDIT.md`) |
| §13 WCAG 2.2 AA, sécurité | ✅ en grande partie — audit manuel lecteur d'écran à faire |
| §14 Pages légales provisoires, informations à compléter identifiées | ✅ provisoire — **informations légales manquantes** |
| §15 Intégrité commerciale | ✅ |
| §16 Fichiers de collaboration | ✅ |
| Conditions contractuelles (CGV de prestation) | ❌ non rédigées : contenu juridique à fournir |
