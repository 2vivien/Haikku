export const GENDER_OPTS = [
  { value: 'homme', label: 'Homme' },
  { value: 'femme', label: 'Femme' },
] as const;

export const FRAMING_OPTS = [
  { value: 'tete', label: 'Tête seule (sans vêtement)' },
  { value: 'buste', label: 'Tête avec vêtement' },
] as const;

export const STYLE_OPTS = [
  { value: 'bonnet-court', label: 'Bonnet court' },
  { value: 'bonnet-long', label: 'Bonnet long' },
  { value: 'pics', label: 'Mèches anime' },
  { value: 'carre', label: 'Carré pop' },
] as const;

export const EXP_OPTS = [
  { value: 'cool', label: 'Cool' },
  { value: 'sourire', label: 'Sourire' },
  { value: 'clin-doeil', label: 'Clin d’œil' },
  { value: 'etoiles', label: 'Étoiles' },
  { value: 'detendu', label: 'Détendu' },
  { value: 'surpris', label: 'Surpris' },
] as const;

export const GLASSES_OPTS = [
  { value: 'aucune', label: 'Sans' },
  { value: 'sur-nez', label: 'Sur le nez' },
  { value: 'sur-front', label: 'Sur le front' },
] as const;

export const OUTFIT_OPTS = [
  { value: 'tshirt', label: 'T-shirt' },
  { value: 'debardeur', label: 'Débardeur' },
  { value: 'capuche', label: 'Hoodie' },
  { value: 'blouson', label: 'Blouson' },
] as const;
