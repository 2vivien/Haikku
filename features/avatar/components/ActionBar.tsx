'use client';

import { useState } from 'react';
import { Check, Copy, Download, Loader2 } from 'lucide-react';
import { saveBlobAsFile } from '../hooks/avatarUrl';

interface ActionBarProps {
  readonly seed: string;
  readonly svg: string;
  readonly apiPath: string;
  readonly pngApiPath: string;
}

/** Boutons d'export : copier l'URL, télécharger SVG ou PNG. */
export function ActionBar({ seed, svg, apiPath, pngApiPath }: ActionBarProps) {
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const base = (seed.trim() || 'mascotte').replace(/[^a-zA-Z0-9_-]/g, '_');

  const downloadPng = async () => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(pngApiPath);
      if (!res.ok) throw new Error('PNG error');
      saveBlobAsFile(await res.blob(), `${base}.png`);
    } catch { setError('Impossible de générer le PNG.'); } finally { setLoading(false); }
  };

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        <button type="button" onClick={async () => { await navigator.clipboard.writeText(`${window.location.origin}${apiPath}`); setCopied(true); setTimeout(() => setCopied(false), 1800); }} className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500] whitespace-nowrap cursor-pointer">
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
          <span>{copied ? 'Copié' : "Copier l'URL"}</span>
        </button>
        <button type="button" onClick={() => saveBlobAsFile(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }), `${base}.svg`)} className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500] whitespace-nowrap cursor-pointer">
          <Download className="h-3.5 w-3.5" aria-hidden="true" /><span>SVG</span>
        </button>
        <button type="button" onClick={downloadPng} disabled={loading} className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500] whitespace-nowrap cursor-pointer">
          {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <Download className="h-3.5 w-3.5" aria-hidden="true" />}<span>PNG</span>
        </button>
      </div>
      {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
