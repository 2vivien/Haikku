# Composants du studio (`components/`)

Interface de l'atelier Haikku : fond neutre sombre, une seule couleur d'accent, filets de 1 px et rayons de 6 à 8 px. Les tokens (`--color-*`, `--font-*`) sont définis dans `app/globals.css`. Les composants utilisent les utilitaires Tailwind et ne portent aucune logique métier : ils reçoivent tout de `useStudioState()` via `app/page.tsx`.

## Assemblage

- `StudioHeader.tsx` : barre fixe compacte, marque Haikku, navigation interne, tirage aléatoire.
- `PanelHeader.tsx` : en-tête de panneau réutilisable (titre, métadonnée, actions).
- `ControlSection.tsx` : rubrique de réglages séparée par un filet, sans carte imbriquée.
- `CopyButton.tsx` : copie presse-papiers avec retour d'état et nettoyage du minuteur.
- `ForceToggle.tsx` : bascule « Forcer / Forcé » partagée par tous les contrôles.
- `RandomizePartButton.tsx` : bouton iconique « Mélanger cette partie », branché sur `randomizePart` via `usePartRandomizer()`.

## Aperçu et export

- `SeedField.tsx` : saisie de seed, compteur, tirage aléatoire et aide contextuelle.
- `AvatarPreview.tsx` : portrait à la taille choisie (plafonnée à 280 px par le panneau), légende texte discrète, fondu d'entrée (opacity seule) et état vide.
- `ActionBar.tsx` : téléchargements SVG/PNG, copie du SVG ou de l'URL, états de chargement et d'erreur.

## Réglages

- `StudioControls.tsx` : regroupe Rendu, Visage, Couleurs et Tenue, avec compteur de forçages et réinitialisation.
- `VariantControl.tsx` : options discrètes en pastilles ou en grille, `aria-pressed` et forçage.
- `ColorControl.tsx` : pastilles de palette, valeur hex, coche contrastée et forçage.

## Galerie et intégration

- `NeighborGallery.tsx` + `NeighborGroup.tsx` : quatre familles de rendu, vignettes cliquables, état chargé discret.
- `IntegrationBox.tsx` : sélecteur de taille et URL publique.
- `CodeSnippet.tsx` : onglets HTML / React / Next.js / JavaScript, navigation au clavier et copie du code.

## Accessibilité et mouvement

Focus visible global, labels associés, `aria-pressed` / `aria-busy` / `role="tab"` et messages d'erreur annoncés. `prefers-reduced-motion` est respecté côté CSS et via `useReducedMotion()` pour les fondus `motion/react`.
