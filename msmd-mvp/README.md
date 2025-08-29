# My Story – My Dream (MVP)

**Objectif**: MVP sans bug, prêt pour Netlify (frontend) + Render (backend optionnel), testable par 10 familles.

## Parcours utilisateur
Accueil → Choix thème → Intro → Choix 1 → Résumé 1 → Choix 2 → Résumé 2 → Histoire finale → Narration audio → Rejouer.

- 4–6 thèmes illustrés (icônes simplifiées).
- Narration audio apaisante + musique douce (ON/OFF).
- Mobile-first (responsive). Aucune collecte de données personnelles.

## Déploiement rapide (Netlify Drop — sans backend)
1. Zipper le dossier `frontend/` (ou utiliser ce dépôt complet, Netlify lira la config).
2. Sur Netlify, **New site from Git** (recommandé) ou **Drag & Drop** le dossier build `frontend/dist` si déjà buildé localement.
3. Build command: `npm run build`, Publish directory: `frontend/dist`.
4. Le MVP fonctionne 100% en mode **hors-ligne / sans API** grâce au générateur d’histoires **mock** intégré.
5. Pour activer l’IA réelle + TTS, voir “Mode API (optionnel)” plus bas.

## Installation locale (frontend)
```bash
cd frontend
npm i
npm run dev
# build de prod
npm run build
npm run preview
```

## Mode API (optionnel: FastAPI sur Render)
- Déployez le backend `backend/` (Render gratuit suffit) :
  - Créez un service **Web** sur Render, Python 3.11, Start command: `uvicorn app:app --host 0.0.0.0 --port $PORT`
  - Variables d’env.: `OPENAI_API_KEY`, `TTS_PROVIDER` (`azure|google|elevenlabs`), et leurs clés associées (voir `.env.example`).
- Sur Netlify, ajoutez la variable `VITE_API_BASE` pointant vers votre backend (ex: `https://msmd-backend.onrender.com`).  
- Le frontend détecte `VITE_API_BASE` et appelle les endpoints `/generate` et `/tts`.

## Qualité & conformité
- 3 passes QA (checklist fournie).
- Privacy by Design: aucune donnée utilisateur stockée; tout se passe côté client. Aucune analytics par défaut.
- Accessibilité: contrastes, focus visibles, police lisible, contrôles TTS ON/OFF.

## Stack
- **Frontend**: React + TypeScript + Tailwind + Vite.
- **Backend**: FastAPI (Python). Endpoints `/generate` (GPT) et `/tts` (Text-to-Speech).
- **Hébergement**: Netlify (frontend) + Render (backend).

## Scripts utiles
- Frontend: `npm run lint`, `npm run test` (placeholder), `npm run format`.
- Backend: `uvicorn app:app --reload`.

## Licence
Usage interne MVP. À adapter avant publication publique.
