/**
 * Convertisseur SVG vers PNG côté serveur via @resvg/resvg-js (import dynamique).
 * Ne charge aucune police système car le SVG généré n'en utilise pas.
 */

/** Erreur levée lorsque le moteur natif @resvg/resvg-js est indisponible. */
export class PngRendererUnavailableError extends Error {
  constructor(cause?: unknown) {
    super('Le moteur natif @resvg/resvg-js est indisponible.');
    this.name = 'PngRendererUnavailableError';
    if (cause instanceof Error) {
      this.cause = cause;
    }
  }
}

/**
 * Convertit une chaîne SVG en tampon PNG à la largeur demandée.
 * @param svg Chaîne SVG générée par le moteur.
 * @param size Largeur cible en pixels (16 à 1024).
 * @returns Tampon binaire PNG prêt à être servi par l'API.
 */
export async function renderSvgToPng(svg: string, size: number): Promise<Uint8Array> {
  let ResvgConstructor: (typeof import('@resvg/resvg-js'))['Resvg'];

  try {
    const mod = await import('@resvg/resvg-js');
    ResvgConstructor = mod.Resvg;
  } catch (error) {
    throw new PngRendererUnavailableError(error);
  }

  try {
    const resvg = new ResvgConstructor(svg, {
      fitTo: {
        mode: 'width',
        value: size,
      },
      font: {
        loadSystemFonts: false,
      },
    });
    const rendered = resvg.render();
    return rendered.asPng();
  } catch (error) {
    if (
      error instanceof Error &&
      (error.message.includes('Cannot find module') ||
        error.message.includes('node-loader') ||
        error.message.includes('.node'))
    ) {
      throw new PngRendererUnavailableError(error);
    }
    throw error;
  }
}
