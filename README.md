# Haikku

Générateur d'avatars déterministes : un studio web pour composer un portrait et une
bibliothèque npm réutilisable, `haikku`, construite sur le même moteur.

Le moteur produit un SVG autonome (formes et définitions internes uniquement : aucune
police, aucune image externe, aucun filtre). Une même seed avec les mêmes options donne
toujours exactement le même SVG, octet pour octet.

## Démarrer

```sh
bun install
bun run dev
```

Le studio est servi sur `http://localhost:3000`.

## Commandes

| Commande | Rôle |
| --- | --- |
| `bun run dev` | Serveur de développement Next.js |
| `bun run build` | Build de production du studio |
| `bun run start` | Serve de la version construite |
| `bun run typecheck` | Vérification TypeScript stricte |
| `bun run lint` | ESLint |
| `bun run test` | Vitest (moteur, route API, bibliothèque) |
| `bun run build:lib` | Compile le paquet `haikku` dans `packages/haikku/dist` |

## Organisation

- `app/` — pages du studio et route `GET /api/avatar`.
- `features/avatar/engine/` — moteur : hachage et PRNG, palettes, configurations,
  pièces du portrait, rendu SVG, conversion PNG et validation des entrées.
- `features/avatar/hooks/` — état du studio, surcharges par champ, mélange d'une partie.
- `features/avatar/components/` — interface du studio.
- `packages/haikku/` — paquet npm public (façade `createAvatar`, adaptateurs React et
  Node, tests et documentation dédiée).

La route publique accepte `seed`, `size` (16–1024), `format` (`svg` ou `png`), `mode`,
`gender`, `framing`, `style`, `expression`, `glasses`, `outfit` et les couleurs `bg`,
`skin`, `hair`, `accent` en `#RRGGBB`. Une seed explicite est servie avec un cache
immuable ; sans seed, la réponse n'est pas mise en cache et une seed éphémère est
créée. Le rendu PNG est converti par `@resvg/resvg-js` et protégé par une limite de
débit en mémoire.

## Bibliothèque npm

```js
import { createAvatar, createAvatarBatch } from 'haikku';

const { seed, svg, dataUri, config } = createAvatar({
  seed: 'v1-shibuya',
  size: 128,
  mode: 'anime',
});

const avatars = createAvatarBatch({ seed: 'v1-lot', count: 3 });
```

Points d'entrée : `haikku` (sans dépendance obligatoire), `haikku/react` (pair
`react` optionnel) et `haikku/node` (pair `@resvg/resvg-js` optionnel pour le PNG).
Les options sont validées à l'exécution par liste blanche ; une valeur invalide lève
une `TypeError`. Voir `packages/haikku/README.md` pour l'API complète.

## Déterminisme et versions de seed

`fnv1a32` et `mulberry32` alimentent un générateur indépendant par attribut : forcer
un champ ne décale jamais les autres tirages. Les nouvelles seeds sont préfixées
`v1-` ; `getSeedVersion()` renvoie `1` pour les seeds historiques non préfixées, ce qui
conserve les avatars déjà générés. Les couleurs tirées automatiquement respectent un
écart de clarté perceptuelle d'au moins 15 avec le fond.

## Vérification continue

`.github/workflows/ci.yml` rejoue, sur chaque push et pull request : installation
des dépendances, typecheck, lint, tests, build du studio et build du paquet.

## Licence

MIT.
