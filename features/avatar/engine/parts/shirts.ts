import { CREAM_COLOR, INK_COLOR, WHITE_COLOR, getAccentShadow, getSkinShadow } from '../palettes';
import type { HexColor } from '../types';

/**
 * Génère un t-shirt streetwear oversize avec vraies manches courtes, bras dégagés et col côtelé.
 */
export function renderTshirt(skin: HexColor, accent: HexColor, neck: string): string {
  const skinShadow = getSkinShadow(skin);
  const shadow = getAccentShadow(accent);
  return (
    `<path d="M40 184L28 202h34v-24ZM160 184l12 18h-34v-24Z" fill="${skin}" stroke="${INK_COLOR}" stroke-width="2.2"/>` +
    `<path d="M160 184l12 18h-20l-6-20Z" fill="${skinShadow}"/>` +
    neck +
    `<path d="M84 140Q100 156 116 140l30 12 22 28-24 8-8-14v28H64v-28l-8 14-24-8 22-28Z" fill="${accent}" stroke="${INK_COLOR}" stroke-width="2.2"/>` +
    `<path d="M100 148Q108 148 116 140l30 12 22 28-24 8-8-14v28h-36Z" fill="${shadow}"/>` +
    `<path d="M81 139Q100 157 119 139l-3 5Q100 162 84 144Z" fill="${shadow}" stroke="${INK_COLOR}" stroke-width="2"/>` +
    `<path d="M64 174l8-5M136 174l-8-5" fill="none" stroke="${INK_COLOR}" stroke-width="1.6" opacity=".45"/>` +
    `<path d="M112 162h13v8h-13Z" fill="${CREAM_COLOR}" stroke="${INK_COLOR}" stroke-width="1.4"/>`
  );
}

/**
 * Génère un véritable débardeur côtelé avec emmanchures échancrées, épaules et bras nus.
 */
export function renderTankTop(skin: HexColor, accent: HexColor): string {
  const skinShadow = getSkinShadow(skin);
  return (
    `<path d="M90 124v13Q88 145 58 153 32 162 24 202H176Q168 162 142 153 112 145 110 137v-13Z" fill="${skin}" stroke="${INK_COLOR}" stroke-width="2.2"/>` +
    `<path d="M91 130Q100 141 109 130v10Q100 146 91 139ZM110 137Q112 145 142 153 168 162 176 202h-34Q132 168 110 137Z" fill="${skinShadow}"/>` +
    `<g fill="none"><path d="M56 172l-4 30M144 172l4 30M78 156Q90 160 96 157M122 156Q110 160 104 157" stroke="${INK_COLOR}" stroke-width="1.6" opacity=".45"/><path d="M90 138Q100 144 110 138" stroke="${INK_COLOR}" stroke-width="2.4"/><circle cx="100" cy="143" r="2" stroke="${CREAM_COLOR}" stroke-width="1.4"/></g>` +
    `<path d="M68 150l11-2Q83 170 100 170 117 170 121 148l11 2Q126 172 136 184l2 18H62l2-18Q74 172 68 150Z" fill="${accent}" stroke="${INK_COLOR}" stroke-width="2.2"/>` +
    `<path d="M100 170Q117 170 121 148l11 2Q126 172 136 184l2 18h-38Z" fill="${getAccentShadow(accent)}"/>` +
    `<path d="M84 172v30M100 173v29M116 172v30" stroke="${WHITE_COLOR}" stroke-width="1.1" opacity=".25"/>`
  );
}
