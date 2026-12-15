import type {
  BG_KINDS, COLOR_IDS, EFFECT_IDS, ENGINE_VERSION, EYEWEAR_IDS,
  EXPRESSION_IDS, FORMAT_IDS, FRAMING_IDS, HEADWEAR_IDS, NECKWEAR_IDS,
  POSE_IDS, PROP_IDS, SHAPE_IDS, SKIN_IDS, TILT_VALUES,
} from './catalog';

export type SkinId = (typeof SKIN_IDS)[number];
export type ExpressionId = (typeof EXPRESSION_IDS)[number];
export type PoseId = (typeof POSE_IDS)[number];
export type TiltValue = (typeof TILT_VALUES)[number];
export type NeckwearId = (typeof NECKWEAR_IDS)[number];
export type HeadwearId = (typeof HEADWEAR_IDS)[number];
export type EyewearId = (typeof EYEWEAR_IDS)[number];
export type PropId = (typeof PROP_IDS)[number];
export type EffectId = (typeof EFFECT_IDS)[number];
export type BgKind = (typeof BG_KINDS)[number];
export type ColorId = (typeof COLOR_IDS)[number];
export type FramingId = (typeof FRAMING_IDS)[number];
export type ShapeId = (typeof SHAPE_IDS)[number];
export type FormatId = (typeof FORMAT_IDS)[number];

/** Specification complete de l'arriere-plan (forme du depot mere). */
export interface BackgroundSpec {
  kind: BgKind;
  color: ColorId;
  color2?: ColorId;
}

/** Configuration interne de la mascotte, identique a celle du depot mere. */
export interface MascotAvatarConfig {
  v: typeof ENGINE_VERSION;
  skin: SkinId;
  expression: ExpressionId;
  pose: PoseId;
  tilt: TiltValue;
  neckwear: NeckwearId;
  neckColor: ColorId;
  headwear: HeadwearId;
  eyewear: EyewearId;
  prop: PropId;
  effects: EffectId;
  bg: BackgroundSpec;
}

/** Options de rendu geometrique et de cadrage. */
export interface MascotRenderOptions {
  size: number;
  framing: FramingId;
  shape: ShapeId;
  transparent: boolean;
}

/** Contexte partage passe a chaque generateur de partie SVG. */
export interface PartContext {
  config: MascotAvatarConfig;
  options: MascotRenderOptions;
  prefix: string;
}
