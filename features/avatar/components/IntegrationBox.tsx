'use client';

import { useState, useSyncExternalStore } from 'react';
import { Check, Copy } from 'lucide-react';

interface IntegrationBoxProps {
  readonly apiPath: string;
  readonly size: number;
  readonly onSizeChange: (size: number) => void;
}

const SIZES = [64, 128, 256, 512] as const;
const emptySubscribe = () => () => {};

/** Zone d'intégration HTML prête à copier avec taille configurable. */
export function IntegrationBox({ apiPath, size, onSizeChange }: IntegrationBoxProps) {
  const configured = (process.env.NEXT_PUBLIC_BASE_URL ?? '').replace(/\/+$/, '');
  const origin = useSyncExternalStore(
    emptySubscribe,
    () => configured || window.location.origin,
    () => configured || 'https://mon-app.vercel.app'
  );
  const [copied, setCopied] = useState(false);
  const snippet = `<img src="${origin}${apiPath}" alt="Avatar" width="${size}" height="${size}" />`;

  return (
    <section id="integration" className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900">Intégration HTML</h2>
          <p className="text-sm text-slate-600">Stockez uniquement la seed utilisateur ; l&apos;avatar se recalcule à l&apos;identique.</p>
        </div>
        <div className="flex items-center gap-1.5" role="group" aria-label="Taille de sortie">
          {SIZES.map((s) => (
            <button key={s} type="button" onClick={() => onSizeChange(s)} aria-pressed={size === s} className={`min-h-[40px] rounded-lg px-3 text-xs font-mono tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500] ${size === s ? 'bg-slate-900 text-white' : 'border border-slate-200 text-slate-700 hover:bg-slate-50'}`}>{s}px</button>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-lg border border-slate-200 bg-slate-50 p-3.5">
        <pre className="overflow-x-auto font-mono text-xs text-slate-800">{snippet}</pre>
        <button type="button" onClick={async () => { await navigator.clipboard.writeText(snippet); setCopied(true); setTimeout(() => setCopied(false), 1800); }} className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#FF4500] px-4 py-2 text-xs font-semibold text-white hover:bg-[#E03D00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500] whitespace-nowrap shrink-0 cursor-pointer">
          {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
          <span>{copied ? 'Copié' : 'Copier le code'}</span>
        </button>
      </div>
    </section>
  );
}
