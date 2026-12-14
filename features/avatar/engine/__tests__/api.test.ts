import { NextRequest } from 'next/server';
import { beforeEach, describe, expect, it } from 'vitest';
import { GET } from '@/app/api/avatar/route';
import { resetPngRateLimits } from '../rate-limit';

function makeRequest(query: string, ip = '127.0.0.1'): NextRequest {
  return new NextRequest(`http://localhost:3000/api/avatar${query}`, {
    headers: { 'x-forwarded-for': ip },
  });
}

describe('GET /api/avatar', () => {
  beforeEach(() => {
    resetPngRateLimits();
  });

  it('renvoie du SVG déterministe avec en-têtes de cache immuables quand seed fournie', async () => {
    const res1 = await GET(makeRequest('?seed=shibuya-01'));
    const res2 = await GET(makeRequest('?seed=shibuya-01'));

    expect(res1.status).toBe(200);
    expect(res1.headers.get('Content-Type')).toBe('image/svg+xml; charset=utf-8');
    expect(res1.headers.get('Cache-Control')).toBe('public, max-age=31536000, immutable');
    expect(res1.headers.get('X-Content-Type-Options')).toBe('nosniff');
    expect(res1.headers.get('Access-Control-Allow-Origin')).toBe('*');

    const body1 = await res1.text();
    const body2 = await res2.text();
    expect(body1).toBe(body2);
    expect(body1).toContain('<svg');
  });

  it('renvoie no-store si aucune seed n’est fournie', async () => {
    const res = await GET(makeRequest(''));
    expect(res.status).toBe(200);
    expect(res.headers.get('Cache-Control')).toBe('no-store');
  });

  it('renvoie 400 sur chaque paramètre invalide', async () => {
    const invalidQueries = [
      '?seed=',
      `?seed=${'a'.repeat(65)}`,
      '?seed=ok&size=15',
      '?seed=ok&size=1025',
      '?seed=ok&size=abc',
      '?seed=ok&size=128.5',
      '?seed=ok&format=jpg',
      '?seed=ok&bg=ZZZZZZ',
      '?seed=ok&skin=12345',
      '?seed=ok&hair=red',
      '?seed=ok&accent=blue',
      '?seed=ok&style=inconnu',
      '?seed=ok&expression=triste',
      '?seed=ok&glasses=soleil',
      '?seed=ok&outfit=costume',
      '?seed=ok&framing=invalide',
      '?seed=ok&gender=autre',
      '?seed=ok&mode=voxel',
    ];

    for (const q of invalidQueries) {
      const res = await GET(makeRequest(q));
      expect(res.status).toBe(400);
      const payload = (await res.json()) as { erreur?: string };
      expect(typeof payload.erreur).toBe('string');
    }
  });

  it('sépare framing=tete/buste, gender=homme/femme et mode=anime/3d', async () => {
    const teteRes = await GET(makeRequest('?seed=shibuya-01&framing=tete'));
    const busteRes = await GET(makeRequest('?seed=shibuya-01&framing=buste'));
    const femmeRes = await GET(makeRequest('?seed=shibuya-01&gender=femme&framing=tete'));
    const hommeRes = await GET(makeRequest('?seed=shibuya-01&gender=homme&framing=tete'));
    const mode3dRes = await GET(makeRequest('?seed=shibuya-01&mode=3d&style=casque'));
    const modeAnimeRes = await GET(makeRequest('?seed=shibuya-01&mode=anime&style=casque'));

    expect(teteRes.status).toBe(200);
    expect(busteRes.status).toBe(200);
    expect(femmeRes.status).toBe(200);
    expect(hommeRes.status).toBe(200);
    expect(mode3dRes.status).toBe(200);
    expect(modeAnimeRes.status).toBe(200);

    const teteSvg = await teteRes.text();
    const busteSvg = await busteRes.text();
    expect(teteSvg).not.toBe(busteSvg);
    expect(teteSvg).toContain('translate(100 104)');
    expect(teteSvg).not.toContain('M90 124');
    expect(busteSvg).toContain('translate(100 84)');
    expect(busteSvg).toContain('M90 124');
    expect(await femmeRes.text()).not.toBe(await hommeRes.text());
    expect(await mode3dRes.text()).not.toBe(await modeAnimeRes.text());
  });

  it('génère un PNG valide avec en-têtes binaires corrects', async () => {
    const res = await GET(makeRequest('?seed=shibuya-01&format=png&size=128&style=pics&glasses=sur-front'));
    expect(res.status).toBe(200);
    expect(res.headers.get('Content-Type')).toBe('image/png');
    expect(res.headers.get('X-Content-Type-Options')).toBe('nosniff');

    const bytes = new Uint8Array(await res.arrayBuffer());
    expect(Array.from(bytes.slice(0, 4))).toEqual([0x89, 0x50, 0x4e, 0x47]);
  });
});
