# Hooks du studio (`hooks/`)

- `useStudioState.ts` : état local de la seed, des surcharges forcées, du rendu client immédiat, de la taille et des 12 seeds voisines. Expose `randomizePart(key)`.
- `avatarUrl.ts` : construction des URL `/api/avatar` et encodage Data URI du SVG.
- `controlOptions.ts` : listes fermées d'options des contrôles.
- `partKeys.ts` : association partie → champs de configuration et signature comparable.
- `mixPart.ts` : tirage déterministe d'un nouveau seed pour un mélange ciblé.
- `partRandomizer.ts` : publication du mélangeur actif vers les contrôles, sans prop supplémentaire sur la page.
- `seedWords.ts` : vocabulaire partagé de seeds lisibles.

## Choix d'architecture pour `randomizePart`

`buildConfig` tire chaque champ avec un PRNG isolé `createFieldRng(seed, champ)` (FNV-1a + mulberry32). Modifier un seul champ par la seed imposerait de figer tous les autres en surcharges forcées, ce qui transformerait un mélange en une dizaine de verrous et casserait le modèle « une seed = un portrait ». La solution retenue est donc la plus simple et robuste : dériver un **nouveau seed complet** jusqu'à ce qu'au moins un champ libre de la partie visée change, avec une boucle bornée à 32 essais (`mixPart.ts`). Les candidats sont dérivés de `fnv1a32(seed + partie + essai)` via `mulberry32` : mêmes état et partie → même résultat, sans `Math.random`.

Conséquences assumées : les champs verrouillés (`forced`) restent strictement inchangés car `activeOverrides` les applique par-dessus le nouveau seed ; les autres champs libres suivent le nouveau seed. Si tous les champs de la partie sont verrouillés, le mélange est un no-op.

## Taille

`activeOverrides.size` utilise la taille choisie (plus de `size: 256` codé en dur) : `config.size` alimente le SVG local, la légende, l'URL d'export et la largeur du PNG servi par l'API.
