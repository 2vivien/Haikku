# haikku

Générateur d'avatars SVG déterministes écrit en TypeScript, sans dépendance obligatoire.
Une seed et des options donnent toujours exactement le même portrait. Le paquet embarque
le moteur d'avatar existant de ce dépôt et expose trois points d'entrée : `haikku`,
`haikku/react` et `haikku/node`.

## Installation

```sh
npm i haikku
```

Node >= 20. Le point d'entrée principal n'a aucune dépendance : ni React, ni moteur
natif de rendu PNG. Les pairs `react` (>= 19) et `@resvg/resvg-js` (^2.6.2) sont
optionnels et ne servent qu'aux sous-chemins `haikku/react` et `haikku/node`.

## Générer un avatar

ESM :

```js
import { createAvatar } from 'haikku';

const { seed, config, svg, dataUri, output } = createAvatar({
  seed: 'v1-shibuya',
  size: 128,
});

console.log(seed);    // 'v1-shibuya'
console.log(config);  // AvatarConfig complet et résolu
console.log(svg);     // chaîne SVG autonome
console.log(output);  // identique à svg par défaut (format: 'svg')
```

CommonJS :

```js
const { createAvatar } = require('haikku');

const { svg } = createAvatar({ seed: 'v1-shibuya', size: 128 });
```

`createAvatar(input)` valide son entrée par liste blanche stricte et lève une `TypeError`
avec un message explicite (`Haikku: …`) si une clé est inconnue ou une valeur invalide.
Elle retourne :

| Champ | Description |
| --- | --- |
| `seed` | Seed utilisée : celle fournie ou une seed créée par `createSeed()` |
| `config` | `AvatarConfig` complet : tous les attributs résolus, taille incluse |
| `svg` | Chaîne SVG autonome |
| `dataUri` | `data:image/svg+xml;charset=utf-8,` suivi du SVG encodé |
| `output` | `dataUri` si `format: 'dataUri'`, sinon `svg` |

## Génération par lot

`createAvatarBatch(input)` génère plusieurs avatars en un seul appel. Les seeds sont
dérivées de la seed de base par `fnv1a32` avec un index de lot : chaque avatar est
reproductible et distinct des autres. `count` doit être un entier entre 1 et 100 inclus ;
les autres clés suivent la même liste blanche stricte que `createAvatar`.

```js
import { createAvatarBatch } from 'haikku';

const avatars = createAvatarBatch({ seed: 'v1-lot', count: 3, mode: 'anime' });
// tableau de 3 AvatarResult : seed, config, svg, dataUri et output
```

Sans `seed` fournie, une seed de base est créée par `createSeed()` puis dérivée de la
même façon. Les surcharges d'options (`mode`, `size`, couleurs, `category`, `mascot`…)
s'appliquent à chaque élément du lot :

```js
const mascottes = createAvatarBatch({
  seed: 'x', count: 2, category: 'mascotte',
  mascot: { neckwear: 'aucun', pose: 'salut' },
});
// 2 AvatarResult de catégorie mascotte, sans cravate
```

## Options

Toutes les options sont optionnelles. Les couleurs sont normalisées en `#RRGGBB`
majuscules ; la forme sans `#` est acceptée.

| Option | Valeurs autorisées | Défaut |
| --- | --- | --- |
| `seed` | chaîne de 1 à 64 caractères | `createSeed()` |
| `size` | entier de 16 à 1024 | `256` |
| `format` | `svg`, `dataUri` | `svg` |
| `mode` | `anime`, `3d` | tiré de la seed |
| `gender` | `homme`, `femme` | tiré de la seed |
| `framing` | `tete` (tête seule), `buste` (avec vêtement) | tiré de la seed |
| `style` | `bonnet-court`, `bonnet-long`, `pics`, `carre`, `casquette`, `casque`, `tresses`, `chignons` | tiré de la seed |
| `expression` | `cool`, `sourire`, `clin-doeil`, `etoiles`, `detendu`, `surpris` | tiré de la seed |
| `glasses` | `aucune`, `sur-nez`, `sur-front` | tiré de la seed |
| `outfit` | `tshirt`, `debardeur`, `capuche`, `blouson` | tiré de la seed |
| `bgColor` | `#RRGGBB` | tiré de la palette de fonds |
| `skinColor` | `#RRGGBB` | tiré de la palette de peaux |
| `hairColor` | `#RRGGBB` | tiré de la palette de cheveux |
| `accentColor` | `#RRGGBB` | tiré de la palette d'accents |
| `category` | `streetwear`, `mascotte` | `streetwear` |
| `mascot` | objet strict de champs `MascotConfig` | `mascotSeedToConfig(seed)` |

L'objet `mascot` accepte `skin`, `expression`, `pose`, `tilt`, `neckwear`, `neckColor`,
`headwear`, `eyewear`, `prop`, `effects`, `bgKind`, `bgColor`, `bgColor2`, `framing`
(`full` ou `bust`), `shape` (`square`, `rounded`, `circle`) et `transparent`. Chaque
champ est validé par liste blanche (`validateMascotOverrides`), sans clé inconnue.

Les valeurs autorisées sont aussi exportées depuis `haikku` : `RENDER_MODES`,
`GENDERS`, `FRAMINGS`, `HAIR_STYLES`, `EXPRESSIONS`, `GLASSES_STYLES`,
`OUTFIT_STYLES`, `OUTPUT_FORMATS`, `AVATAR_CATEGORIES`, les catalogues mascotte
`SKIN_IDS`, `SKIN_PALETTES`, `EXPRESSION_IDS`, `POSE_IDS`, `TILT_VALUES`,
`NECKWEAR_IDS`, `HEADWEAR_IDS`, `EYEWEAR_IDS`, `PROP_IDS`, `EFFECT_IDS`,
`BG_KINDS`, `COLOR_IDS`, `COLOR_PALETTE`, `STATIC_COLORS`, `LAYER_ORDER`,
`ANCHORS`, les libellés (`EXPRESSION_LABELS`, `POSE_LABELS`, `TILT_LABELS`, …),
ainsi que `MascotConfig`, `AvatarConfig`, `AvatarOverrides`, `HexColor`, `Palette`.
Sont également ré-exportés `validateAvatarOptions`, `validateMascotOverrides`,
`buildConfig`, `mascotSeedToConfig`, `applyCoherenceRules`, `ensureContrast`,
`perceptualLightness`, `renderAvatarSvg`, `renderMascotSvg`, `fnv1a32`,
`mulberry32`, `createFieldRng`, `pickFrom`, `POETIC_SEEDS`, `mascotVariantSeed`
et `mascotGallery`.
Le point d'entrée principal exporte aussi `createAvatarBatch` et le type
`AvatarBatchOptions` (`count` en plus des options d'un avatar).

## Mascotte et graines poétiques

`category: 'mascotte'` remplace le portrait streetwear par le port fidèle du moteur
mascotte du dépôt mère : créature ronde en repère 400×400, 8 peaux, 6 expressions,
6 poses, 5 inclinaisons de tête, cravate / nœud / écharpe, couvre-chefs, lunettes,
objets, effets et 4 styles de fond. Le SVG est autonome, déterministe octet pour
octet, avec dégradés internes mais sans filtre, image ni police externe (< 12 Ko).
Il porte `aria-label="Avatar mascotte, expression X"`.

`mascotSeedToConfig(seed)` dérive la configuration complète depuis la seed avec les
pondérations et l'ordre PRNG du dépôt mère. `mascot` permet de verrouiller ou
retirer chaque slot : `neckwear: 'aucun'` retire la cravate, `headwear`, `eyewear`,
`prop`, `effects` et `transparent` font de même. Les règles de cohérence sont
appliquées après les surcharges (`fache` + `monocle` retire le monocle, le fond reste
distinct de la couleur de cravate). Les 12 couleurs de `COLOR_IDS` remplacent le jaune
par des teintes variées, sans toucher aux palettes streetwear ni aux avatars déjà générés.

```js
import { createAvatar, POETIC_SEEDS, mascotGallery } from 'haikku';

const graines = mascotGallery(3);  // 24 variantes reproductibles de la galerie

const { svg } = createAvatar({
  seed: graines[0],
  category: 'mascotte',
  mascot: {
    expression: 'wow', pose: 'pouce', tilt: 4,
    neckwear: 'noeud', neckColor: 'rose-bonbon',
    bgKind: 'gradient', bgColor: 'bleu-cobalt',
    framing: 'bust', shape: 'circle',
  },
});
```

`POETIC_SEEDS` contient les 24 graines figées de la galerie, `mascotGallery(generation)`
les 24 seeds d'une génération et `mascotVariantSeed(base, generation)` une variante :
la génération 0 rend `base`, les suivantes un hash FNV-1a déterministe en base 36
(64 caractères maximum). Cela permet de créer des variantes aléatoires mais
reproductibles à partir des 24 graines.

## React (`haikku/react`)

Nécessite `react` >= 19 (pair optionnel).

```jsx
import { Avatar } from 'haikku/react';

export function Profile() {
  return <Avatar seed="v1-shibuya" size={128} className="avatar" alt="Portrait" />;
}
```

`Avatar` accepte toutes les options de la table plus `className` et `alt`. Si aucune
seed n'est fournie, un seed stable est conservé pour la durée de vie du composant ;
l'avatar est recalculé uniquement quand une option change. Le composant rend une
balise `<img>` alimentée par le data URI, avec `width` et `height` issus de la
configuration, sans style inline ni effet.

## Node (`haikku/node`)

La conversion PNG repose sur `@resvg/resvg-js`, **à installer soi-même** car le pair
est optionnel :

```sh
npm i @resvg/resvg-js
```

```js
const { createAvatarPng, writeAvatarPng, PngRendererUnavailableError } = require('haikku/node');

const { seed, size, png } = await createAvatarPng({ seed: 'v1-shibuya', size: 128 });
// png est un Uint8Array

const written = await writeAvatarPng('./out/avatars/shibuya.png', {
  seed: 'v1-shibuya',
  size: 128,
});
// Le dossier parent est créé si besoin ; written.path reprend le chemin demandé.
```

Si le moteur natif n'est pas installé ou ne peut pas se charger,
`PngRendererUnavailableError` est levée. Le format `png` de la route HTTP du studio
reste distinct de cette API publique, qui ne propose que `svg` et `dataUri`.

## Déterminisme et version de seed

Le moteur n'utilise jamais `Math.random()` : `fnv1a32` (FNV-1a 32 bits) et
`mulberry32` alimentent un PRNG indépendant par attribut via `createFieldRng`.
Une surcharge sur un champ ne décale donc jamais les autres tirages, et une même
seed avec les mêmes options produit un SVG identique octet pour octet.

`createSeed()` crée une seed préfixée `v1-` (`SEED_PREFIX`, `SEED_VERSION = 1`).
`getSeedVersion(seed)` lit ce préfixe et renvoie `1` pour les seeds historiques sans
préfixe. Le préfixe est une simple métadonnée : `buildConfig` traite la seed comme
une chaîne opaque, ce qui préserve les avatars déjà générés. Les couleurs tirées
par défaut passent par `ensureContrast`, qui garantit un écart de clarté
perceptuelle CIELAB L* d'au moins 15 avec le fond ; une couleur fournie explicitement
est appliquée telle quelle.

## SVG autonome, sans police ni image externe

`renderAvatarSvg` assemble un SVG circulaire (`viewBox="0 0 200 200"`, `width` et
`height` à la taille demandée) composé uniquement de formes et de définitions
internes : aucune police, aucun filtre, aucune balise `<image>`, aucune ressource
externe. Le data URI est donc autonome, et la conversion PNG est configurée avec
`loadSystemFonts: false` : aucun rendu ne dépend des polices installées sur la
machine.

## Licence

MIT.
