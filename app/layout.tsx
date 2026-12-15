import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Haikku — Studio d’avatars SVG & PNG',
  description:
    'Studio de création d’avatars déterministes : une seed, un portrait reproductible, exportable en SVG ou en PNG via une URL publique.',
  openGraph: {
    title: 'Haikku — Studio d’avatars SVG & PNG',
    description:
      'Studio de création d’avatars déterministes avec export SVG, PNG et intégration par URL.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Haikku — Studio d’avatars SVG & PNG',
    description:
      'Studio de création d’avatars déterministes avec export SVG, PNG et intégration par URL.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${jakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body suppressHydrationWarning className="min-h-screen bg-canvas font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
