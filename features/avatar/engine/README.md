# Moteur d'avatar (`engine/`)

Moteur TypeScript pur et déterministe (zéro dépendance React ou Next.js) :

- `types.ts` : types stricts et énumérations fermées.
- `palettes.ts` : palettes officielles et jetons de couleur.
- `hash.ts` : hachage FNV-1a 32 bits et PRNG Mulberry32 isolé par champ.
- `config.ts` : résolution de `AvatarConfig` avec règle de contraste perceptuel (ΔL ≥ 15).
- `parts/` : fonctions pures par partie du corps (≤ 50 lignes chacune).
- `render.ts` : assemblage SVG autonome sans polices, filtres ni images externes.
- `validate.ts` : validation par liste blanche des paramètres de requête.
- `png.ts` : conversion SVG → PNG via `@resvg/resvg-js` (import dynamique côté serveur).
