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
  const st = is3d ? '' : ` stroke="${INK_COLOR}" stroke-width="2.2"`;
  return (
    `<path d="M40 182L28 202h40v-26ZM160 182l12 18h-40v-26Z" fill="${is3d ? 'url(#s)' : skin}"${st}/>` +
    `<path d="M160 182l12 18h-22l-6-20Z" fill="${skinShadow}"${is3d ? ' opacity=".45"' : ''}/>` +
    neck +
    `<path d="M84 140Q100 ${dip} 116 140l30 12 22 28-24 8-8-14v28H64v-28l-8 14-24-8 22-28Z" fill="${is3d ? 'url(#a)' : accent}"${st}/>` +
    `<path d="M100 ${dip - 6}Q108 ${dip - 6} 116 140l30 12 22 28-24 8-8-14v28h-36Z" fill="${shadow}"${is3d ? ' opacity=".35"' : ''}/>` +
    `<path d="M81 139Q100 ${collar} 119 139l-3 6Q100 ${collar + 6} 84 145Z" fill="${shadow}"${is3d ? '' : ` stroke="${INK_COLOR}" stroke-width="2"`}/>` +
    `<path d="M64 174l8-5M136 174l-8-5" fill="none" stroke="${is3d ? shadow : INK_COLOR}" stroke-width="1.6" opacity=".45"/>` +
    (is3d ? '' : `<path d="M112 162h13v8h-13Z" fill="${CREAM_COLOR}" stroke="${INK_COLOR}" stroke-width="1.4"/>`)
  );
}

/**
 * Génère un véritable débardeur côtelé avec emmanchures échancrées, épaules et bras nus.
 */
export function renderTankTop(skin: HexColor, accent: HexColor, femme: boolean, is3d = false): string {
  const skinShadow = getSkinShadow(skin);
  const shadow = getAccentShadow(accent);
  const midY = femme ? 174 : 170;
  const strapX = femme ? 73 : 68;
  const st = is3d ? '' : ` stroke="${INK_COLOR}" stroke-width="2.2"`;
  return (
    `<path d="M90 124v13Q88 145 58 153 32 162 24 202H176Q168 162 142 153 112 145 110 137v-13Z" fill="${is3d ? 'url(#n)' : skin}"${st}/>` +
    `<path d="M91 130Q100 141 109 130v10Q100 146 91 139ZM110 137Q112 145 142 153 168 162 176 202h-34Q132 168 110 137Z" fill="${skinShadow}"${is3d ? ' opacity=".45"' : ''}/>` +
    `<g fill="none"><path d="M56 172l-4 30M144 172l4 30M78 156Q90 160 96 157M122 156Q110 160 104 157" stroke="${is3d ? skinShadow : INK_COLOR}" stroke-width="1.6" opacity=".45"/><path d="M90 138Q100 144 110 138" stroke="${is3d ? skinShadow : INK_COLOR}" stroke-width="2"/>${is3d ? '' : `<circle cx="100" cy="143" r="2" stroke="${CREAM_COLOR}" stroke-width="1.4"/>`}</g>` +
    `<path d="M${strapX} 150l9-2Q84 ${midY} 100 ${midY} 116 ${midY} 118 148l${200 - strapX - 118} 2Q126 172 136 184l2 18H62l2-18Q74 172 ${strapX} 150Z" fill="${is3d ? 'url(#a)' : accent}"${st}/>` +
    `<path d="M100 ${midY}Q116 ${midY} 118 148l${200 - strapX - 118} 2Q126 172 136 184l2 18h-38Z" fill="${shadow}"${is3d ? ' opacity=".35"' : ''}/>` +
    `<path d="M84 172v30M100 175v27M116 172v30" stroke="${WHITE_COLOR}" stroke-width="1.1" opacity=".25"/>`
  );
}
