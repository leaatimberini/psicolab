import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { ProgressProvider } from '@/features/progress/ProgressContext';
import { AppShell } from '@/components/ui/AppShell';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'PsicoLab II — Aprendé, comprendé y conectá',
    template: '%s | PsicoLab II',
  },
  description:
    'Plataforma educativa interactiva e independiente para preparar el parcial de Teorías y Sistemas Psicológicos II (Licenciatura en Psicología, UAI).',
  authors: [{ name: 'Leandro Emanuel Timberini (@leaa.emanuel)', url: 'https://instagram.com/leaa.emanuel' }],
  creator: 'Leandro Emanuel Timberini (@leaa.emanuel)',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/icons/icon.svg',
    apple: '/icons/icon.svg',
  },
  openGraph: {
    title: 'PsicoLab II — Teorías y Sistemas Psicológicos II',
    description:
      'Módulos en 6 niveles, PsicoHistorias ilustradas, laboratorio interactivo, juegos, mapa conceptual, flashcards y simulador de parciales.',
    type: 'website',
    locale: 'es_AR',
    siteName: 'PsicoLab II',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#14213D' },
    { media: '(prefers-color-scheme: dark)', color: '#0B1120' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR" className={plusJakarta.variable} suppressHydrationWarning>
      <body className="antialiased">
        <ProgressProvider>
          <AppShell>{children}</AppShell>
        </ProgressProvider>
      </body>
    </html>
  );
}
