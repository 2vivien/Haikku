/**
 * Types stricts et énumérations fermées du moteur d'avatar streetwear & effet 3D.
 */

/** Couleur hexadécimale stricte au format #RRGGBB. */
export type HexColor = `#${string}`;

/** Rendus visuels disponibles : 2D anime cel-shaded ou 2D effet 3D doux. */
export const RENDER_MODES = ['anime', '3d'] as const;

/** Type union des rendus visuels autorisés. */
export type RenderMode = (typeof RENDER_MODES)[number];

/** Genres disponibles pour l'adaptation du visage, du regard et des détails. */
export const GENDERS = ['homme', 'femme'] as const;

/** Type union des genres autorisés. */
export type Gender = (typeof GENDERS)[number];

/** Modes de cadrage : tête seule sans vêtement ou portrait avec vêtement. */
export const FRAMINGS = ['tete', 'buste'] as const;

/** Type union des cadrages autorisés. */
export type Framing = (typeof FRAMINGS)[number];

/** Styles de coiffure et couvre-chef disponibles. */
export const PORTRAIT_STYLES = [
  'bonnet-court',
  'bonnet-long',
  'pics',
  'carre',
  'casquette',
  'casque',
  'tresses',
  'chignons',
] as const;

/** Type union des styles de coiffure autorisés. */
export type PortraitStyle = (typeof PORTRAIT_STYLES)[number];

/** Expressions faciales supportées par le portrait. */
export const EXPRESSIONS = [
  'cool',
  'sourire',
  'clin-doeil',
  'etoiles',
  'detendu',
  'surpris',
] as const;

/** Type union des expressions faciales autorisées. */
export type Expression = (typeof EXPRESSIONS)[number];

/** Styles de lunettes autorisés. */
export const GLASSES_STYLES = ['aucune', 'sur-nez', 'sur-front'] as const;

/** Type union des styles de lunettes autorisés. */
export type GlassesStyle = (typeof GLASSES_STYLES)[number];

/** Styles de tenue streetwear autorisés. */
export const OUTFIT_STYLES = [
  'tshirt',
  'debardeur',
  'capuche',
  'blouson',
] as const;

/** Type union des styles de tenue autorisés. */
export type OutfitStyle = (typeof OUTFIT_STYLES)[number];

/** Formats de sortie pris en charge par l'API. */
export const OUTPUT_FORMATS = ['svg', 'png'] as const;

/** Type union des formats de sortie. */
export type OutputFormat = (typeof OUTPUT_FORMATS)[number];

/** Palette de couleurs immuable. */
export type Palette = readonly HexColor[];

/** Configuration complète et résolue nécessaire au rendu d'un avatar. */
export interface AvatarConfig {
  readonly mode: RenderMode;
  readonly gender: Gender;
  readonly framing: Framing;
  readonly bgColor: HexColor;
  readonly skinColor: HexColor;
  readonly hairColor: HexColor;
  readonly accentColor: HexColor;
  readonly style: PortraitStyle;
  readonly expression: Expression;
  readonly glasses: GlassesStyle;
  readonly outfit: OutfitStyle;
  readonly size: number;
}

/** Surcharges partielles appliquées par-dessus la configuration dérivée de la seed. */
export interface AvatarOverrides {
  readonly mode?: RenderMode;
  readonly gender?: Gender;
  readonly framing?: Framing;
  readonly bgColor?: HexColor;
  readonly skinColor?: HexColor;
  readonly hairColor?: HexColor;
  readonly accentColor?: HexColor;
  readonly style?: PortraitStyle;
  readonly expression?: Expression;
  readonly glasses?: GlassesStyle;
  readonly outfit?: OutfitStyle;
  readonly size?: number;
}
