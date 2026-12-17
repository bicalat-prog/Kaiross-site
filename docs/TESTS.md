# Tests

## Lancer
```bash
npm run check                          # lint + types + unitaires + build
npm run build && npm run test:e2e      # navigateur (Chromium bureau 1440 px + Pixel 7)
```

## Tests unitaires — Vitest (`tests/unit`) : 26 tests
- **validation** : demande complète valide, e-mail invalide, description trop courte, valeur hors liste, formats de téléphone, offre inconnue ignorée, longueurs bornées, cohérence étapes / schéma complet, formulaire de contact.
- **rate-limit** : blocage au-delà de la limite, libération après la fenêtre, isolation des clés, mémoire bornée, éviction des clés les moins récentes.
- **Server Actions** : *aucun succès simulé sans service configuré*, erreurs de champs serveur, champ piège, envoi trop rapide, durée invalide, indépendance vis-à-vis de l’horloge, absence de durée (sans JS), limitation, envoi réel avec `fetch` simulé (corps vérifié, HTML échappé), erreur du prestataire.

## Tests navigateur — Playwright (`tests/e2e`) : 62 cas (58 exécutés, 4 propres à un appareil)
- Les 15 pages : statut 200, un seul `h1`, titre, description, canonique, `lang="fr"`, aucun débordement horizontal, **aucune erreur console**.
- 404 personnalisée (statut 404), aucun lien interne cassé, `robots.txt` / `sitemap.xml`, en-têtes de sécurité.
- Lien d'évitement, navigation principale avec `aria-current`, menu mobile (ouverture, Échap, retour du focus, navigation, fermeture au passage en largeur bureau), navigation sans JavaScript, FAQ, labels « Concept », hébergeur non présenté comme confirmé.
- Devis : erreurs par étape, focus sur le premier champ fautif dans l’ordre d’affichage, retour arrière sans perte, refus explicite sans service configuré, saisie conservée ; sélection au clavier.
- Contact : `aria-invalid`, focus, refus explicite.

## Vérifications complémentaires (scripts ponctuels, non versionnés)
- Balayage de 16 URL × 7 largeurs (320, 375, 390, 768, 1024, 1440, 1920 px) : aucun débordement, aucune erreur console, un `h1` par page.
- Captures d'écran examinées visuellement (bureau 1440 px et mobile 375 px).
- Détection des violations CSP via `securitypolicyviolation`.
- Lighthouse 13.8 : voir `AUDIT.md`.

## Non vérifié dans cet environnement
- Lecteurs d'écran réels (NVDA, VoiceOver), Safari et Firefox, appareils physiques.
- Envoi réel d'e-mail (aucun compte Resend).
- Mesures terrain (INP réel, réseau mobile réel) : à suivre après mise en ligne.
