'use client';

import { useState, type KeyboardEvent } from 'react';
import { CopyButton } from './CopyButton';

const TABS = ['HTML', 'React', 'Next.js', 'JavaScript'] as const;
type SnippetTab = (typeof TABS)[number];

function buildSnippets(url: string, size: number): Record<SnippetTab, string> {
  return {
    HTML: `<img\n  src="${url}"\n  alt="Avatar"\n  width="${size}"\n  height="${size}"\n/>`,
    React: `export function Avatar() {\n  return (\n    <img\n      src="${url}"\n      alt="Avatar"\n      width={${size}}\n      height={${size}}\n    />\n  );\n}`,
    'Next.js': `import Image from 'next/image';\n\nexport function Avatar() {\n  return (\n    <Image\n      src="${url}"\n      alt="Avatar"\n      width={${size}}\n      height={${size}}\n      unoptimized\n    />\n  );\n}`,
    JavaScript: `const avatar = document.createElement('img');\navatar.src = '${url}';\navatar.alt = 'Avatar';\navatar.width = ${size};\navatar.height = ${size};`,
  };
}

interface CodeSnippetProps {
  readonly url: string;
  readonly size: number;
}

/** Onglets d'intégration avec extrait lisible, copie et URL de référence. */
export function CodeSnippet({ url, size }: CodeSnippetProps) {
  const [tab, setTab] = useState<SnippetTab>('HTML');
  const code = buildSnippets(url, size)[tab];

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const step = event.key === 'ArrowRight' ? 1 : TABS.length - 1;
    const next = TABS[(TABS.indexOf(tab) + step) % TABS.length];
    setTab(next);
    document.getElementById(`snippet-tab-${next}`)?.focus();
  };

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-inset">
      <div className="flex items-center justify-between gap-3 border-b border-line px-3">
        <div role="tablist" aria-label="Format d’intégration" onKeyDown={onTabKeyDown} className="flex items-center gap-1 overflow-x-auto">
          {TABS.map((item) => (
            <button
              key={item}
              id={`snippet-tab-${item}`}
              type="button"
              role="tab"
              aria-selected={tab === item}
              aria-controls="snippet-panel"
              tabIndex={tab === item ? 0 : -1}
              onClick={() => setTab(item)}
              className={`shrink-0 border-b-2 px-2.5 py-2.5 text-[12px] font-medium transition-colors cursor-pointer ${tab === item ? 'border-accent text-ink' : 'border-transparent text-subtle hover:text-ink'}`}
            >
              {item}
            </button>
          ))}
        </div>
        <CopyButton value={code} label="Copier" variant="ghost" className="shrink-0" />
      </div>
      <div id="snippet-panel" role="tabpanel" aria-labelledby={`snippet-tab-${tab}`} className="overflow-x-auto px-4 py-3">
        <pre className="font-mono text-[12px] leading-[1.8] text-ink"><code>{code}</code></pre>
      </div>
      <div className="truncate border-t border-line px-4 py-2 font-mono text-[11px] text-subtle" title={url}>{url}</div>
    </div>
  );
}
