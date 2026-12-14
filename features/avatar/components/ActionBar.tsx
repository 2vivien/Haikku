'use client';

import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { saveBlobAsFile } from '../hooks/avatarUrl';
import { CopyButton } from './CopyButton';

interface ActionBarProps {
  readonly seed: string;
  readonly svg: string;
  readonly apiPath: string;
  readonly pngApiPath: string;
}

/** Export du portrait : téléchargements SVG/PNG et copie du code ou de l'URL. */
export function ActionBar({ seed, svg, apiPath, pngApiPath }: ActionBarProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const base = (seed.trim() || 'mascotte').replace(/[^a-zA-Z0-9_-]/g, '_');

  const downloadSvg = () => {
    setError(null);
    saveBlobAsFile(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), `${base}.svg`);
  };

  const downloadPng = async () => {
    setError(null);
    setLoading(true);
    try {
      const response = await fetch(pngApiPath);
      if (!response.ok) throw new Error('PNG unavailable');
      saveBlobAsFile(await response.blob(), `${base}.png`);
    } catch {
      setError('Le PNG n’a pas pu être généré. Réessayez dans un instant.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-2.5 border-t border-line pt-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-subtle">Exporter</p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button type="button" onClick={downloadSvg} className="inline-flex min-h-[36px] items-center gap-2 rounded-md border border-accent bg-accent px-3 text-[12px] font-semibold text-canvas transition-colors hover:bg-accent-hover cursor-pointer">
          <Download className="h-3.5 w-3.5" aria-hidden="true" /> Télécharger SVG
        </button>
        <button type="button" onClick={downloadPng} disabled={loading} aria-busy={loading} className="inline-flex min-h-[36px] items-center gap-2 rounded-md border border-line bg-raised px-3 text-[12px] font-medium text-ink transition-colors hover:border-line-strong disabled:opacity-60 cursor-pointer">
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <Download className="h-3.5 w-3.5" aria-hidden="true" />}
          {loading ? 'Génération…' : 'Télécharger PNG'}
        </button>
        <CopyButton value={svg} label="Copier le SVG" className="min-h-[36px] justify-start" />
        <CopyButton value={() => `${window.location.origin}${apiPath}`} label="Copier l’URL" className="min-h-[36px] justify-start" />
      </div>
      {error && <p role="alert" className="text-[12px] text-[#FF9475]">{error}</p>}
    </div>
  );
}
