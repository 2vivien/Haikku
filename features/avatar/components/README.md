# Composants du studio (`components/`)

Interface de l'atelier Haikku : fond neutre sombre, une seule couleur d'accent, filets de 1 px et rayons de 6 à 8 px. Les tokens (`--color-*`, `--font-*`) sont définis dans `app/globals.css`. Les composants utilisent les utilitaires Tailwind et ne portent aucune logique métier : ils reçoivent tout de `useStudioState()` via `app/page.tsx`.

Le studio bascule entre **Mascotte** et **Streetwear**. La catégorie Mascotte reprend le modèle du dépôt mère : `config.mascot` (`MascotConfig`), slots verrouillables, onglets par famille, vignettes rendues par le moteur et 24 graines poétiques.

## Assemblage

- `StudioHeader.tsx` : barre fixe compacte, marque Haikku, navigation interne, tirage aléatoire.
- `CategorySwitch.tsx` : bascule Mascotte / Streetwear, pilotée par `updateOverride('category', value)`.
- `PanelHeader.tsx` : en-tête de panneau réutilisable (titre, métadonnée, actions).
- `ControlSection.tsx` : rubrique de réglages séparée par un filet, sans carte imbriquée.
- `CopyButton.tsx` : copie presse-papiers avec retour d'état et nettoyage du minuteur.
- `ForceToggle.tsx` : bascule « Forcer / Forcé » des contrôles streetwear.
- `RandomizePartButton.tsx` : bouton iconique « Mélanger cette partie ».
- `controlProps.ts` : `ControlBaseProps`, socle partagé par les contrôles streetwear.
- `mascotProps.ts` : types structurels du studio mascotte (`MascotStudioApi`, sections, choix, onglets).
- `mascotChoices.ts` : construction des sections d'onglet (options + vignettes) depuis les catalogues et libellés.

## Studio mascotte

- `MascotStudio.tsx` : assemble aperçu, exports, graine et onglets dans deux colonnes.
- `MascotSeedBar.tsx` : « Graine (seed) », état « Déterministe via seed » / « Mode personnalisé (code) », bouton « Aléatoire ».
- `MascotTabs.tsx` : onglets Corps / Visage / Pose / Tenue / Tête / Accessoires / Fond.
- `MascotTabContent.tsx` : sections de l'onglet actif, un verrou par slot.
- `MascotOptionGrid.tsx` : grille de vignettes prévisualisées avec bouton « Verrouiller ».
- `MascotColorSwatches.tsx` : 12 pastilles pour la couleur de tenue et les couleurs de fond.
- `MascotLockButton.tsx` : « Verrouiller » / « <titre> verrouillé », avec `aria-pressed`.
- `MascotPreview.tsx` : aperçu principal et sélecteurs Cadrage, Forme, Transparence.
- `MascotToggleGroup.tsx` : sélecteur segmenté générique pour ces trois options de rendu.
- `MascotOutput.tsx` : URL API lisible et exports SVG/PNG via `ActionBar`.
- `MascotGallery.tsx` + `MascotTile.tsx` : panneau `#mascotte`, 24 graines en grille 4 / 6 / 12 colonnes, bouton « Régénérer », nom complet au survol et indicateur de verrouillage.

Les libellés exacts (Émerveillé, Fâché, -8°, Nœud pap., Casque, Cœur, Éclats, Dégradé) viennent de `engine/mascot/labels.ts`, repris par `hooks/mascotLabels.ts` et `hooks/mascotOptions.ts`. Les vignettes appellent `renderAvatarSvg` avec un seul slot modifié, comme `services/tabChoices.ts` du dépôt mère.

## Streetwear (inchangé)

- `StudioControls.tsx` : coque du panneau (en-tête, compteur de forçages, réinitialisation).
- `StreetwearControls.tsx` : Rendu, Visage, Couleurs et Tenue, conservés à l'identique.
- `VariantControl.tsx`, `ColorControl.tsx` : options discrètes et pastilles de palette.
- `SeedField.tsx`, `AvatarPreview.tsx`, `ActionBar.tsx` : saisie, aperçu et exports.
- `NeighborGallery.tsx` + `NeighborGroup.tsx` : quatre familles de rendu, vignettes cliquables.
- `IntegrationBox.tsx`, `CodeSnippet.tsx` : taille de sortie, URL publique et extraits de code.

## Accessibilité et mouvement

Focus visible global, labels associés, `aria-pressed` / `aria-busy` / `role="tab"` et messages d'erreur annoncés. `prefers-reduced-motion` est respecté côté CSS et via `useReducedMotion()` pour les fondus `motion/react` (opacité seule, ni zoom ni rebond). Les vignettes affichent des data URI avec un `<img>` natif : la règle `@next/next/no-img-element` est désactivée localement, comme dans `NeighborGroup.tsx`.

## Copy

Les textes visibles emploient le tiret court `-` entouré d'espaces, jamais U+2013 ni U+2014 : titres, sous-titres, `title`, `aria-label` et commentaires repris dans l'interface.
