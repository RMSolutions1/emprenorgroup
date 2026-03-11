import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { MainLayout } from '@/components/layout/MainLayout';
import { SiteConfigProvider } from '@/lib/site-config-context';
import {
  getPublicSiteConfig,
  getPublicOffices,
  getPublicServices,
} from '@/lib/public-data';
import { SITE_CONFIG } from '@/lib/constants';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    'ingeniería',
    'construcción',
    'arquitectura',
    'refrigeración',
    'viviendas',
    'electricidad',
    'infraestructura',
    'Grupo Emprenor',
  ],
  authors: [{ name: SITE_CONFIG.name }],
  openGraph: {
    type: 'website',
    locale: 'es_AR',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [config, offices, services] = await Promise.all([
    getPublicSiteConfig().catch(() => null),
    getPublicOffices().catch(() => null),
    getPublicServices().catch(() => null),
  ]);

  return (
    <html lang="es" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <SiteConfigProvider
          config={config}
          offices={offices}
          services={services}
        >
          <MainLayout>{children}</MainLayout>
        </SiteConfigProvider>
      </body>
    </html>
  );
}
