import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mascotte Studio — Générateur d’avatars SVG & PNG',
  description:
    'Générateur déterministe d’avatars mascotte SVG et PNG avec API publique et studio interactif.',
  openGraph: {
    title: 'Mascotte Studio — Générateur d’avatars SVG & PNG',
    description:
      'Générateur déterministe d’avatars mascotte SVG et PNG avec API publique et studio interactif.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mascotte Studio — Générateur d’avatars SVG & PNG',
    description:
      'Générateur déterministe d’avatars mascotte SVG et PNG avec API publique et studio interactif.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased font-sans selection:bg-[#FF4500]/15 selection:text-[#FF4500]"
      >
        {children}
      </body>
    </html>
  );
}
