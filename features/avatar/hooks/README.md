# Hooks du studio (`hooks/`)

- `useStudioState.ts` : compose l'API streetwear historique (seed, `forced`, `activeOverrides`, `randomizePart`, `updateOverride`, 4 groupes de 6 voisins, URL d'export) avec `useMascotState`. Seed initiale `brise-calme`, catégorie mascotte active par défaut.
- `useMascotState.ts` : état du studio mascotte porté du store du dépôt mère (`config`, `mascotGeneration`, galerie). Expose `setMascotSeed`, `randomize`, `setMascotSlot`, `setMascotOption`, `regenerateMascots`, `selectMascot`.
- `useMascotLocks.ts` : `mascotLocks`, `toggleMascotLock` et `toggleMascotGroup`.
- `mascotState.ts` : `MascotLocks`, `mergeWithLocks` et `applyCoherenceRules` portés du mère. Les slots verrouillés gardent leur valeur, puis la cohérence `fache` + `monocle` force `eyewear: 'aucun'`.
- `mascotLabels.ts` : réexport des libellés exacts du moteur (portés du mère), libellés de forme et de cadrage, et onglets `Corps`, `Visage`, `Pose`, `Tenue`, `Tête`, `Accessoires`, `Fond`.
- `mascotOptions.ts` : une liste d'options par slot, construite depuis les catalogues du moteur et ces libellés, types `MascotOptionValues`/`MascotOptionKey` et `MASCOT_TAB_SLOTS`. Réexporté par `controlOptions.ts`.
- `mascotGallery.ts` : `MASCOT_SEEDS` (les 24 graines exactes) et `buildMascotGroup(seeds, generation)` rendant 24 vignettes en `category: 'mascotte'`, taille 96. Titre « Galerie haïku - 24 graines poétiques ». Interface `MascotGalleryData` distincte de `NeighborGroupData`.
- `controlOptions.ts` : listes fermées streetwear inchangées, `CATEGORY_OPTS`, réexport des options mascotte.
- `avatarUrl.ts` : construction des URL `/api/avatar`, Data URI et `ForcedParts` (catégorie conservée, champs plats mascotte retirés).
- `partKeys.ts` : association partie -> champs streetwear et signature comparable.
- `mixPart.ts`, `partRandomizer.ts`, `seedWords.ts` : inchangés.

## Modèle mascotte (dépôt mère)

`mascotSeedToConfig(seed, overrides?)` fournit une `MascotConfig` déterministe. `setMascotSeed` et `randomize` appliquent `mergeWithLocks` (un slot verrouillé garde la valeur précédente) puis `applyCoherenceRules`. `setMascotSlot` applique la cohérence après chaque changement. `toggleMascotGroup` verrouille ou déverrouille tous les slots d'un onglet via `MASCOT_TAB_SLOTS`. Toutes les valeurs sont calculées **hors** des updaters `setState`, qui restent purs.

`regenerateMascots` ne fait qu'incrémenter `mascotGeneration` : aucune part de hasard, une génération donnée redonne toujours les mêmes 24 variantes via `mascotVariantSeed`. `randomize` est le seul tirage aléatoire (bouton « Aléatoire »), comme dans le mère. `selectMascot` est un alias de `setMascotSeed` pour charger une vignette.

`setMascotOption` couvre `size` (taille d'export partagée), `framing`, `shape` et `transparent`. `toggleCategoryLock` fige un `Partial<MascotConfig>` dans les overrides et `categoryLocked` reflète `forced.category`.

## Choix d'architecture pour `randomizePart`

`buildConfig` tire chaque champ streetwear avec un PRNG isolé `createFieldRng(seed, champ)` (FNV-1a + mulberry32). Modifier un seul champ par la seed imposerait de figer tous les autres en surcharges forcées, ce qui transformerait un mélange en une dizaine de verrous et casserait le modèle « une seed = un portrait ». La solution retenue est donc la plus simple et robuste : dériver un **nouveau seed complet** jusqu'à ce qu'au moins un champ libre de la partie visée change, avec une boucle bornée à 32 essais (`mixPart.ts`). Les candidats sont dérivés de `fnv1a32(seed + partie + essai)` via `mulberry32` : mêmes état et partie -> même résultat, sans `Math.random`.

Conséquences assumées : les champs verrouillés (`forced`) restent strictement inchangés car `activeOverrides` les applique par-dessus le nouveau seed ; les autres champs libres suivent le nouveau seed. Si tous les champs de la partie sont verrouillés, le mélange est un no-op.

## Taille

`activeOverrides.size` utilise la taille choisie : `config.size` alimente le SVG local, la légende, l'URL d'export et la largeur du PNG servi par l'API. Les vignettes de la galerie utilisent une taille fixe de 96, indépendante de la taille d'export.
