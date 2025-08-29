# QA CHECKLIST — MSMD MVP (3 passes)

## PASS 1 — Fonctionnel de base
- [ ] Parcours complet sans rechargement: Accueil → Thème → Intro → Choix 1 → Résumé 1 → Choix 2 → Résumé 2 → Fin → Narration → Rejouer.
- [ ] 6 thèmes visibles, sélection claire, état actif.
- [ ] Boutons cliquables, feedback (hover/focus).
- [ ] Narration: bouton ON/OFF TTS fonctionne. Musique de fond ON/OFF fonctionne.
- [ ] Responsive: iPhone SE/8, iPhone 13/14, iPad, Android medium. Pas de débordement.
- [ ] Aucun crash console.

## PASS 2 — Accessibilité & UX coucher
- [ ] Focus visible au clavier. Tab order logique.
- [ ] Police lisible le soir (≥16px), contrastes OK.
- [ ] Animation douce (pas agressive), transitions 150–250ms.
- [ ] Textes apaisants pour l’intro. Aucun contenu anxiogène.

## PASS 3 — Technique & Privacy
- [ ] Aucun tracking/analytics par défaut.
- [ ] Aucune collecte de données personnelles.
- [ ] Variables d’env. **non** exposées dans le client.
- [ ] Si `VITE_API_BASE` défini: appels API OK, erreurs gérées (fallback sur mock).
- [ ] Netlify: build success, 200 OK, assets minifiés.
