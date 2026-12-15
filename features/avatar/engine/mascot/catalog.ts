/**
 * Catalogues append-only de la mascotte, portes du depot mere.
 * Regle de stabilite : ne jamais reordonner ni supprimer un element existant.
 */
export const ENGINE_VERSION = 1 as const;

/** Palette statique des traits et elements fixes de la mascotte. */
export const STATIC_COLORS = {
  eyeDark: '#1B1B1B', eyeHighlight: '#FFFFFF', mouthInside: '#B82032',
  tongue: '#FF6F7D', cheeksAngry: '#FF8A3D', effectStroke: '#1F4E47',
  groundShadow: '#E6DFD0', tieDefaultShade: '#E8590C', creamCanvas: '#FBF7EA',
} as const;

/** Trio de degrade et couleur de sourcils d'une peau. */
export interface SkinPalette {
  readonly light: string;
  readonly base: string;
  readonly shade: string;
  readonly brows: string;
}

/** Les 8 identifiants de couleur de corps. */
export const SKIN_IDS = ['mangue', 'citron', 'menthe', 'ciel', 'rose', 'lavande', 'cacao', 'neige'] as const;

/** Palettes clair/base/ombre/sourcils associees a chaque peau. */
export const SKIN_PALETTES: Record<(typeof SKIN_IDS)[number], SkinPalette> = {
  mangue: { light: '#FFC22E', base: '#FFAA1D', shade: '#F28C0F', brows: '#F26B1D' },
  citron: { light: '#FFE45E', base: '#F9C80E', shade: '#E0A800', brows: '#C97B00' },
  menthe: { light: '#7AE5B8', base: '#3BCE94', shade: '#1FA872', brows: '#137A52' },
  ciel: { light: '#7CC6FE', base: '#48A9F8', shade: '#2183D8', brows: '#155E9E' },
  rose: { light: '#FF9EBB', base: '#FF6B9A', shade: '#E04677', brows: '#B82958' },
  lavande: { light: '#C8B6FF', base: '#9D84F7', shade: '#765AD9', brows: '#583EB5' },
  cacao: { light: '#B88463', base: '#946142', shade: '#6E4228', brows: '#4D2B18' },
  neige: { light: '#FFFFFF', base: '#F1EDE2', shade: '#D9D2C3', brows: '#8C8474' },
};

/** Expressions faciales. */
export const EXPRESSION_IDS = ['joyeux', 'content', 'cool', 'wow', 'confiant', 'fache'] as const;
/** Poses de bras. */
export const POSE_IDS = ['salut', 'hanches', 'pointer', 'bras-tendu', 'pouce', 'poings'] as const;
/** Angles d'inclinaison de tete en degres. */
export const TILT_VALUES = [-8, -4, 0, 4, 8] as const;
/** Accessoires de cou. */
export const NECKWEAR_IDS = ['cravate', 'noeud', 'echarpe', 'aucun'] as const;
/** Couvre-chefs. */
export const HEADWEAR_IDS = ['aucun', 'casquette', 'bonnet', 'paille', 'couronne', 'casque-audio'] as const;
/** Lunettes. */
export const EYEWEAR_IDS = ['aucun', 'rondes', 'soleil', 'monocle'] as const;
/** Objets tenus ou flottants. */
export const PROP_IDS = ['aucun', 'etoile', 'coeur', 'drapeau'] as const;
/** Effets visuels. */
export const EFFECT_IDS = ['auto', 'aucun', 'etincelles', 'vapeur', 'joie'] as const;
/** Styles d'arriere-plan. */
export const BG_KINDS = ['solid', 'gradient', 'rays', 'dots'] as const;
/** Cadrages disponibles. */
export const FRAMING_IDS = ['full', 'bust'] as const;
/** Formes de decoupe disponibles. */
export const SHAPE_IDS = ['square', 'rounded', 'circle'] as const;
/** Formats de sortie. */
export const FORMAT_IDS = ['svg', 'png'] as const;
/** Les 12 identifiants de couleur d'accessoires et de fond. */
export const COLOR_IDS = [
  'orange-vif', 'bleu-cobalt', 'vert-emeraude', 'ambre-or', 'bleu-pervenche', 'rose-bonbon',
  'turquoise', 'violet-amethyste', 'corail-feu', 'azur', 'vert-foret', 'prune',
] as const;
/** Correspondance identifiant de couleur vers code hexadecimal. */
export const COLOR_PALETTE: Record<(typeof COLOR_IDS)[number], string> = {
  'orange-vif': '#FF4500', 'bleu-cobalt': '#0079D3', 'vert-emeraude': '#46D160',
  'ambre-or': '#FFB000', 'bleu-pervenche': '#7193FF', 'rose-bonbon': '#FF66AC',
  turquoise: '#00A896', 'violet-amethyste': '#9B5DE5', 'corail-feu': '#F4511E',
  azur: '#1E88E5', 'vert-foret': '#43A047', prune: '#8E24AA',
};

/** Ordre strict des couches SVG de l'arriere vers l'avant (17 + groupe de decoupe). */
export const LAYER_ORDER = [
  'background', 'shadow', 'arms-back', 'legs', 'body', 'neckwear', 'arms-front',
  'head-base', 'ears', 'cheeks', 'brows', 'eyes', 'mouth', 'eyewear',
  'headwear', 'props', 'effects',
] as const;
