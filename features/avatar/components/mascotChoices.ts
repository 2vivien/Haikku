import { renderAvatarSvg } from '../engine/render';
import {
  BG_KIND_OPTS, EFFECT_OPTS, EXPRESSION_OPTS, EYEWEAR_OPTS, HEADWEAR_OPTS,
  NECKWEAR_OPTS, POSE_OPTS, PROP_OPTS, SKIN_OPTS, TILT_OPTS,
} from '../hooks/mascotOptions';
import type {
  MascotColorId, MascotColorSection, MascotGridSection, MascotSection,
  MascotSlot, MascotSlotValue, MascotStudioApi, MascotTab,
} from './mascotProps';

type OptionList<T extends string | number> = readonly { readonly value: T; readonly label: string }[];
const PREVIEW_SIZE = 96;

function dataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/** Vignette d'option : même rendu que l'aperçu, avec un seul champ changé. */
function preview(api: MascotStudioApi, slot: MascotSlot, value: MascotSlotValue): string {
  return dataUri(renderAvatarSvg({ ...api.config, mascot: { ...api.mascotConfig, [slot]: value }, size: PREVIEW_SIZE }));
}

function grid<T extends Extract<MascotSlotValue, string | number>>(
  api: MascotStudioApi, slot: MascotSlot, title: string, options: OptionList<T>, selected: T,
): MascotGridSection {
  return {
    kind: 'grid', slot, title, selected,
    choices: options.map((option) => ({ value: option.value, label: option.label, preview: preview(api, slot, option.value) })),
    onSelect: (value) => api.setMascotSlot(slot, value),
  };
}

function colorSlot(
  api: MascotStudioApi, slot: 'neckColor' | 'bgColor' | 'bgColor2', title: string, selected: MascotColorId,
): MascotColorSection {
  return { kind: 'colors', slot, title, selected, onSelect: (color) => api.setMascotSlot(slot, color) };
}

/** Construit les sections de l'onglet actif, comme TabContent du dépôt mère. */
export function buildMascotSections(tab: MascotTab, api: MascotStudioApi): readonly MascotSection[] {
  const m = api.mascotConfig;
  if (tab === 'corps') return [grid(api, 'skin', 'Couleur du corps', SKIN_OPTS, m.skin)];
  if (tab === 'visage') return [
    grid(api, 'expression', 'Expression', EXPRESSION_OPTS, m.expression),
    grid(api, 'tilt', 'Inclinaison de la tête', TILT_OPTS, m.tilt),
  ];
  if (tab === 'pose') return [grid(api, 'pose', 'Pose des bras', POSE_OPTS, m.pose)];
  if (tab === 'tenue') return [
    grid(api, 'neckwear', 'Tour de cou', NECKWEAR_OPTS, m.neckwear),
    colorSlot(api, 'neckColor', 'Couleur de tenue', m.neckColor),
  ];
  if (tab === 'tete') return [
    grid(api, 'headwear', 'Couvre-chef', HEADWEAR_OPTS, m.headwear),
    grid(api, 'eyewear', 'Lunettes', EYEWEAR_OPTS, m.eyewear),
  ];
  if (tab === 'accessoires') return [
    grid(api, 'prop', 'Accessoire en main', PROP_OPTS, m.prop),
    grid(api, 'effects', 'Effets visuels', EFFECT_OPTS, m.effects),
  ];
  return [
    grid(api, 'bgKind', "Style d'arrière-plan", BG_KIND_OPTS, m.bgKind),
    colorSlot(api, 'bgColor', 'Couleur principale du fond', m.bgColor),
    colorSlot(api, 'bgColor2', 'Couleur secondaire du fond', m.bgColor2),
  ];
}
