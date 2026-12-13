# 04 — Prompts à exécuter dans l'ordre
Donner à l'agent **un bloc à la fois**, après avoir lu 00 à 03. Valider la sortie avant de passer au suivant.

## Étape 1 — Initialisation
> Crée un projet Next.js (App Router, TypeScript strict, Tailwind). Vérifie sur le web les versions courantes avant d'installer. Ajoute Vitest, shadcn/ui, Tabler Icons. Crée l'arborescence de 01 vide, avec un README.md par dossier. Aucune logique encore. `npm run build` doit passer.

## Étape 2 — Types et hash
> Dans `engine/`, écris `types.ts`, `hash.ts` (FNV-1a 32 bits + PRNG mulberry32, pas de Math.random), `palettes.ts` (valeurs de 02). Tests Vitest : même seed → même entier ; distribution : 10 000 seeds répartissent chaque palette à ±15 %.

## Étape 3 — Configuration
> Écris `config.ts` : `buildConfig(seed, overrides)` qui tire chaque champ avec un PRNG indépendant par champ (pour que changer une surcharge ne décale pas les autres), applique la règle de contraste. Zéro `any`. Tests : surcharge d'un champ ne modifie pas les autres.

## Étape 4 — Parties du SVG
> Écris chaque `parts/*.ts` (fonction pure `(config) => string`, ≤ 50 lignes). Suis 02 à la lettre. Ajoute `render.ts` qui assemble dans l'ordre. Test snapshot par expression et pose. Test : le SVG ne contient ni `<image`, ni `filter`, ni `<script`, ni `font`.

## Étape 5 — Validation et API
> Écris `validate.ts` (liste blanche, aucun spread d'entrée brute) puis `app/api/avatar/route.ts` selon 03. Tests d'intégration : 200, 400 sur chaque paramètre invalide, en-têtes de cache, déterminisme octet pour octet.

## Étape 6 — PNG
> Écris `png.ts` avec `@resvg/resvg-js` (`new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng()`), import dynamique, sans polices (le SVG n'en utilise pas). Branche `format=png`. Vérifie sur le web que la configuration Next.js (`serverExternalPackages`) est correcte pour ce paquet natif et applique-la.

## Étape 7 — Studio
> Construis le studio selon 03 : hooks dans `hooks/`, composants ≤ 50 lignes, page ≤ 120 lignes. Aperçu via data URI du SVG généré côté client.

## Étape 8 — Finition
> Ajoute le snippet d'intégration, les états de chargement, un test E2E Playwright : changer de seed, cliquer sur Aléatoire, copier l'URL.
