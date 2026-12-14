import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { createAvatar } from './index';
import { renderSvgToPng } from '../../../features/avatar/engine/png';

export { PngRendererUnavailableError } from '../../../features/avatar/engine/png';

/** Résultat d'une conversion PNG en mémoire. */
export type AvatarPngResult = {
  readonly seed: string;
  readonly size: number;
  readonly png: Uint8Array;
};

/** Résultat d'une écriture PNG sur disque. */
export type WrittenAvatarPng = AvatarPngResult & { readonly path: string };

/** Génère un avatar puis convertit son SVG en tampon PNG. */
export async function createAvatarPng(input: unknown = {}): Promise<AvatarPngResult> {
  const { seed, config, svg } = createAvatar(input);
  const png = await renderSvgToPng(svg, config.size);
  return { seed, size: config.size, png };
}

/** Écrit un avatar PNG en créant le dossier parent si nécessaire. */
export async function writeAvatarPng(path: string, input: unknown = {}): Promise<WrittenAvatarPng> {
  const result = await createAvatarPng(input);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, result.png);
  return { ...result, path };
}
