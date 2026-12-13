# 01 — Architecture

## Stack
Next.js (App Router), TypeScript strict, Tailwind CSS, shadcn/ui, Tabler Icons, Framer Motion (légère), `@resvg/resvg-js` (PNG seulement), Vitest.
**Avant d'installer quoi que ce soit** : vérifier sur le web la version courante de Next.js et de chaque dépendance et suivre la pratique recommandée actuelle.

## Arborescence
```
src/
  features/avatar/
    engine/            # moteur pur, zéro React, zéro Next
      types.ts         # AvatarConfig, Expression, Pose, Palette
      palettes.ts      # palettes de couleurs (réfs A/B/C)
      hash.ts          # seed -> entier (FNV-1a 32 bits) + PRNG mulberry32
      config.ts        # seed + overrides -> AvatarConfig
      render.ts        # AvatarConfig -> chaîne SVG
      parts/           # un fichier par partie (head, ears, antenna, eyes, mouth, body, arms, tie)
      validate.ts      # validation stricte des entrées
      png.ts           # SVG -> PNG (resvg), import dynamique
    components/        # AvatarPreview, StudioControls, SeedField, UrlBox
    hooks/             # useStudioState
    README.md
  app/
    api/avatar/route.ts        # SVG par défaut, ?format=png
    page.tsx                   # studio (≤ 120 lignes)
```

## Principes
- **Le moteur ne connaît pas Next.** Route et studio l'appellent, rien d'autre.
- Le studio affiche le SVG renvoyé par le **même moteur** que l'API (une seule source de vérité), via `dangerouslySetInnerHTML` uniquement sur du SVG produit par le moteur après validation, ou via `<img src=data:...>` (préféré).
- Aucun état global : l'état du studio est local (`useStudioState`).
- Toute valeur de style passe par `palettes.ts`, jamais de couleur en dur dans les parties.
