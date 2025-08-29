# ARCHITECTURE V1 — MSMD

## Vue d’ensemble
- **Client-Only par défaut** (mock génératif local) pour garantir un test fluide par 10 familles sans configuration.
- **Option IA réelle**: si `VITE_API_BASE` fourni, le client appelle un backend FastAPI pour la génération GPT et le TTS.

## Frontend
- Vite + React + TS + Tailwind.
- State machine simple (Étape: `home|theme|intro|c1|r1|c2|r2|final|narration|replay`).
- Générateur d’histoires **mock**: thèmes → prompts → templates → choix → résumés → finale.
- Narration:
  - **Web Speech API** (speechSynthesis) si disponible — voix douce si trouvée.
  - **WebAudio** fond marin (synthèse) activable ON/OFF.
  - Si `VITE_API_BASE/tts` dispo: lecture d’un flux audio retourné (non obligatoire).

## Backend (optionnel)
- FastAPI, endpoints:
  - `POST /generate` { theme, step, context } → { text, choices? }
  - `POST /tts` { text, voice } → audio (base64 ou URL).
- Intégrations possibles: OpenAI GPT, Azure/Google/ElevenLabs TTS.
- Sécurité minimaliste (CORS restrictif + rate-limit à ajouter en V2).

## Évolutions (V2)
- Système de seed pour rejouer une histoire identique sans stocker d’ID utilisateur.
- Mode “parents seulement” (écran vérouillé, pas de visuel enfant).
- Export audio final (MP3) + PDF de l’histoire.
- Playlist d’ambiances sonores.
