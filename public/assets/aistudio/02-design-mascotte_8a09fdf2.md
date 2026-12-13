# 02 — Design de la mascotte

## Canevas
`viewBox="0 0 200 200"`, fond : cercle plein couvrant tout (avatar rond côté affichage via `rx`). Toutes les coordonnées sont des constantes nommées dans chaque `parts/*.ts`.

## Parties (ordre de dessin, du fond vers l'avant)
1. **Fond** : cercle de la couleur de palette fond.
2. **Ombre** : ellipse centrée en bas, `rgba(0,0,0,0.14)`.
3. **Bras** (selon pose) puis **jambes/torse** : corps de la couleur corps.
4. **Cravate** : nœud + pointe, couleur cravate.
5. **Tête** (groupe incliné via `rotate(angle 100 85)`) : crâne ovale large, **oreilles rondes** (pompons) de chaque côté, **antenne** légèrement tordue avec boule au bout, joues/ombre sous le menton.
6. **Sourcils** puis **yeux** et **bouche** selon l'expression.

## Variantes (énumérations fermées)
- `expression` : `joyeux`, `fier`, `etoiles`, `fache`, `surpris`, `endormi`.
- `pose` : `salut`, `hanches`, `pouce`.
- `headTilt` : -8, -4, 0, 4, 8 degrés.
- `antennaBend` : -1, 0, 1 (courbure de l'antenne).

## Palettes (hex strict, `#RRGGBB`)
- **Fond** : `#FF4500` (signature), `#0079D3`, `#46D160`, `#FFB000`, `#7193FF`, `#FF66AC`, `#00A896`, `#9B5DE5` + issues des réfs : `#1A69BA`, `#403F7D`, `#D71A40`, `#B7CD48`.
- **Corps** : `#FFFFFF`, `#F8F9FA`, `#FFE0B2`, `#FFA726`, `#B3E5FC`, `#E1BEE7`, `#C8E6C9`, `#E5E1DB`, `#F4D8CC`.
- **Cravate** : `#F4511E`, `#1E88E5`, `#43A047`, `#8E24AA`, `#D81B60`, `#3949AB`, `#BB5540`, `#BC995B`.
- **Traits** (yeux, contours) : `#1A1A1A`; bouche : `#C62828`.
Règle de contraste : si fond et corps sont à moins de ΔL 15 (luminance relative), basculer le corps sur la couleur la plus éloignée de la liste. Fonction pure testée dans `config.ts`.

## Style
Formes arrondies, aplats sans dégradés, aucun `filter`, aucun `<image>`, aucune police : le SVG doit être rendu à l'identique par navigateur et par resvg.
