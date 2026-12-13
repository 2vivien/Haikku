# Composants du studio (`components/`)

Chaque composant respecte une responsabilité unique et reste sous 50 lignes :

- `StudioHeader.tsx` : barre supérieure épurée (titre, navigation, réinitialisation).
- `AvatarPreview.tsx` : aperçu principal via Data URI sans requête réseau.
- `ActionBar.tsx` : copie d'URL et téléchargements SVG/PNG.
- `SeedField.tsx` : saisie de seed et tirage aléatoire.
- `ColorControl.tsx` & `VariantControl.tsx` : sélecteurs accessibles avec bascule « forcer ».
- `StudioControls.tsx` : panneau de personnalisation des parties.
- `NeighborGallery.tsx` : grille de 12 seeds voisines cliquables.
- `IntegrationBox.tsx` : extrait HTML `<img>` prêt à copier.
