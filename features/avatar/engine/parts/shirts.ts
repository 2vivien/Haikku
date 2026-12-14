import { CREAM_COLOR, INK_COLOR, WHITE_COLOR, getAccentShadow, getSkinShadow } from '../palettes';
import type { HexColor } from '../types';

/**
 * Génère un t-shirt streetwear avec vraies manches courtes, bras dégagés et col adapté au genre.
 */
export function renderTshirt(skin: HexColor, accent: HexColor, neck: string, femme: boolean, is3d = false): string {
  const skinShadow = getSkinShadow(skin);
  const shadow = getAccentShadow(accent);
  const dip = femme ? 155 : 150;
  const collar = femme ? 157 : 152;
  const gAttr = is3d ? 'stroke="none"' : `stroke="${INK_COLOR}" stroke-width="2.2"`;
  const op = is3d ? ' opacity=".38"' : '';
  return (
    neck +
    `<g ${gAttr}>` +
    `<path d="M40 182L28 202h40v-26ZM160 182l12 18h-40v-26Z" fill="${is3d ? 'url(#s)' : skin}"/>` +
    `<path d="M160 182l12 18h-22l-6-20Z" fill="${skinShadow}" stroke="none"${op}/>` +
    `<path d="M84 140Q100 ${dip} 116 140l30 12 22 28-24 8-8-14v28H64v-28l-8 14-24-8 22-28Z" fill="${is3d ? 'url(#a)' : accent}"/>` +
    `<path d="M100 ${dip - 6}Q108 ${dip - 6} 116 140l30 12 22 28-24 8-8-14v28h-36Z" fill="${shadow}" stroke="none"${op}/>` +
    `<path d="M81 139Q100 ${collar} 119 139l-3 6Q100 ${collar + 6} 84 145Z" fill="${shadow}"/>` +
    `<path d="M64 174l8-5M136 174l-8-5" fill="none" stroke="${is3d ? shadow : INK_COLOR}" stroke-width="1.5" opacity=".5"/>` +
    `</g>` +
    (is3d ? '' : `<path d="M112 162h13v8h-13Z" fill="${CREAM_COLOR}" stroke="${INK_COLOR}" stroke-width="1.4"/>`)
  );
}

/**
 * Génère un véritable débardeur côtelé avec emmanchures échancrées, épaules et bras nus.
 */
export function renderTankTop(skin: HexColor, accent: HexColor, femme: boolean, is3d = false): string {
  const sh = getSkinShadow(skin);
  const ash = getAccentShadow(accent);
  const midY = femme ? 174 : 170;
  const strapX = femme ? 73 : 68;
  const gAttr = is3d ? 'stroke="none"' : `stroke="${INK_COLOR}" stroke-width="2.2"`;
  const op = is3d ? ' opacity=".42"' : '';
  return (
    `<g ${gAttr}>` +
    `<path d="M90 124v13Q88 145 58 153 32 162 24 202H176Q168 162 142 153 112 145 110 137v-13Z" fill="${is3d ? 'url(#n)' : skin}"/>` +
    `<path d="M91 130Q100 141 109 130v10Q100 146 91 139ZM110 137Q112 145 142 153 168 162 176 202h-34Q132 168 110 137Z" fill="${sh}" stroke="none"${op}/>` +
    `<path d="M${strapX} 150l9-2Q84 ${midY} 100 ${midY} 116 ${midY} 118 148l${200 - strapX - 118} 2Q126 172 136 184l2 18H62l2-18Q74 172 ${strapX} 150Z" fill="${is3d ? 'url(#a)' : accent}"/>` +
    `<path d="M100 ${midY}Q116 ${midY} 118 148l${200 - strapX - 118} 2Q126 172 136 184l2 18h-38Z" fill="${ash}" stroke="none"${op}/></g>` +
    `<g fill="none" stroke="${is3d ? sh : INK_COLOR}" stroke-width="1.6" opacity=".45"><path d="M56 172l-4 30M144 172l4 30M90 138Q100 144 110 138"/></g>` +
    `<path d="M84 172v30M116 172v30" stroke="${WHITE_COLOR}" stroke-width="1.1" opacity=".25"/>` +
    (is3d ? '' : `<circle cx="100" cy="143" r="2" fill="none" stroke="${CREAM_COLOR}" stroke-width="1.4"/>`)
  );
}
