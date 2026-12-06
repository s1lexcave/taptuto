# Taptuto — Le mode d'emploi vivant

Micro-web app ultra-rapide et mobile-first pour créer et partager des mini-guides visuels (Particuliers, Locataires, Airbnb, Hôtels, Ecocamps) via QR Code ou NFC — zéro app à installer.

## Stack Cloudflare
- **Runtime & SSR Edge** : Cloudflare Workers + Hono (TypeScript)
- **Base de données** : Cloudflare D1 (`taptuto-db`)
- **Stockage photos** : Cloudflare R2 (`taptuto-media`, compression WebP côté client)
- **Boîte Magique IA** : Cloudflare Workers AI (`@cf/openai/whisper` + `@cf/meta/llama-3.1-8b-instruct-fast`)
- **QR Codes** : SVG ISO scannables générés à la volée (`uqr`)

## Routes principales
- `/` — Landing page minimaliste + aperçu interactif
- `/studio` — Boîte Magique créateur (Voix / Photo + pastilles / Texte-PDF-URL → Structuration & traduction auto FR/EN/ES/DE)
- `/h/:slug` — Hub invité pur (ex: `/h/olas-de-chile`, `/h/maison-des-tilleuls`, `/h/aji-hostal`)
- `/g/:slug` — Lecteur de tuto pur (Pastilles, Étapes, ou Fiche Express 1-tap)
- `/qr?url=...` — Générateur QR Code SVG scannable

## Commandes
```bash
npm install
npm run db:migrate:local
npm run dev
npm run deploy
```
