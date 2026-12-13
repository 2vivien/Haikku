import { NextRequest, NextResponse } from 'next/server';
import { buildConfig } from '@/features/avatar/engine/config';
import { PngRendererUnavailableError } from '@/features/avatar/engine/png';
import { checkPngRateLimit } from '@/features/avatar/engine/rate-limit';
import { renderAvatarSvg } from '@/features/avatar/engine/render';
import { validateAvatarParams } from '@/features/avatar/engine/validate';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function extractClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  return request.headers.get('x-real-ip')?.trim() || 'anonymous';
}

function jsonError(message: string, status: number): NextResponse {
  return NextResponse.json(
    { erreur: message },
    {
      status,
      headers: {
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        'Access-Control-Allow-Origin': '*',
      },
    }
  );
}

/**
 * Endpoint public GET /api/avatar.
 * Renvoie un avatar SVG déterministe par défaut, ou PNG avec ?format=png.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const validation = validateAvatarParams(request.nextUrl.searchParams);
  if (!validation.ok) {
    return jsonError(validation.error, 400);
  }

  const { seed, hasExplicitSeed, size, format, overrides } = validation.data;
  const config = buildConfig(seed, overrides);
  const svg = renderAvatarSvg(config);

  const cacheControl = hasExplicitSeed
    ? 'public, max-age=31536000, immutable'
    : 'no-store';

  const baseHeaders: Record<string, string> = {
    'Cache-Control': cacheControl,
    'X-Content-Type-Options': 'nosniff',
    'Access-Control-Allow-Origin': '*',
  };

  if (format === 'svg') {
    return new NextResponse(svg, {
      status: 200,
      headers: {
        ...baseHeaders,
        'Content-Type': 'image/svg+xml; charset=utf-8',
      },
    });
  }

  const clientIp = extractClientIp(request);
  if (!checkPngRateLimit(clientIp)) {
    return jsonError('Limite de débit PNG dépassée. Réessayez dans une minute.', 429);
  }

  try {
    const { renderSvgToPng } = await import('@/features/avatar/engine/png');
    const pngBytes = await renderSvgToPng(svg, size);

    return new NextResponse(Buffer.from(pngBytes), {
      status: 200,
      headers: {
        ...baseHeaders,
        'Content-Type': 'image/png',
      },
    });
  } catch (error) {
    if (error instanceof PngRendererUnavailableError) {
      return jsonError('Conversion PNG indisponible sur cet environnement.', 501);
    }
    return jsonError('Erreur interne lors de la génération PNG.', 500);
  }
}
