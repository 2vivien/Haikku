# Moteur d'avatar (`engine/`)

Moteur TypeScript pur et déterministe (zéro dépendance React ou Next.js) :

- `types.ts` : types stricts et énumérations fermées, `MascotConfig` et les catégories `streetwear` / `mascotte`.
- `palettes.ts` : palettes streetwear d'origine (`BG_PALETTE`, `SKIN_PALETTE`, `HAIR_PALETTE`, `ACCENT_PALETTE`), palettes de compatibilité `MASCOT_*`, maps d'ombre/lumière et jetons.
- `hash.ts` : hachage FNV-1a 32 bits et PRNG Mulberry32 isolé par champ.
- `config.ts` : résolution de `AvatarConfig` avec contraste perceptuel (ΔL ≥ 15) et `mascot` pour la catégorie mascotte.
- `mascotSeeds.ts` : les 24 graines poétiques figées, `mascotVariantSeed` et `mascotGallery`.
- `mascot/` : port fidèle du moteur mascotte du dépôt mère (micro-fichiers de moins de 80 lignes).
- `parts/` : fonctions pures par partie du portrait streetwear.
- `render.ts` : aiguillage mascotte puis assemblage SVG streetwear inchangé.
- `options.ts` / `validate.ts` : liste blanche stricte des options et paramètres de requête.
- `png.ts` : conversion SVG → PNG via `@resvg/resvg-js` (import dynamique côté serveur).

## Port mascotte (`mascot/`)

Le rendu suit exactement le modèle du dépôt mère `/home/vivien/Workspace/haiku` :
repère 400×400 (`anchors.ts`), `viewBox` bust `70 40 260 260` ou full `0 0 400 400`,
pivot d'inclinaison de tête 200/215, 17 couches `LAYER_ORDER` plus le groupe de
découpe finale, dégradés SVG autorisés, aucun filtre ni image externe, SVG < 12 Ko.

- `catalog.ts` : `SKIN_IDS` et leurs trios clair/base/ombre/sourcils, `EXPRESSION_IDS`, `POSE_IDS`, `TILT_VALUES`, `NECKWEAR_IDS`, `HEADWEAR_IDS`, `EYEWEAR_IDS`, `PROP_IDS`, `EFFECT_IDS`, `BG_KINDS`, `COLOR_IDS` (12 couleurs), `COLOR_PALETTE`, `STATIC_COLORS`, `LAYER_ORDER`.
- `prng.ts` / `weights.ts` : xmur3 + mulberry32 et les pondérations du dépôt mère.
- `seedToConfig.ts` : `mascotSeedToConfig(seed, overrides)` respecte l'ordre du flux PRNG (skin, expression, pose, tilt, neckwear, neckColor, headwear, eyewear, prop, effects, bgKind, bgColor, bgColor2), exclut `bgColor == neckColor` et `bgColor2 == bgColor`, applique les surcharges puis `applyCoherenceRules` (`fache` + `monocle` retire le monocle).
- `render.ts` : `renderMascotSvg(config)` assemble les 18 groupes, `aria-label="Avatar mascotte, expression X"`, formes `square` / `rounded` / `circle` et transparence.
- `parts/` : un générateur par couche, `svg-utils.ts`, `shapeClip.ts`, `types.ts`, `schema.ts`.
- `labels.ts` : libellés français exacts du studio du dépôt mère.

`MascotConfig` est stockée dans `AvatarConfig.mascot` et surchargeable via
`AvatarOverrides.mascot`, `validateMascotOverrides` (objet strict), l'option publique
`mascot` et le paramètre de requête `mascot` (JSON). `neckwear: 'aucun'` retire la
cravate, `headwear` / `eyewear` / `prop` / `effects` se retirent tout autant. Les
variantes de galerie utilisent `POETIC_SEEDS`, `mascotVariantSeed` et `mascotGallery`.
Le chemin streetwear reste octet pour octet identique à l'historique.
