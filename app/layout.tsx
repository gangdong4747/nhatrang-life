import type { Metadata } from 'next';
import './globals.css';
import { MagazineShell } from '@/components/magazine-shell';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.homeDescription,
  robots: { index: siteConfig.launchReady, follow: true },
  verification: { google: siteConfig.googleSiteVerification },
  alternates: { canonical: '/' },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.homeDescription,
    type: 'website',
    locale: 'ko_KR',
    siteName: siteConfig.name,
    images: [
      {
        url: '/media/hero/nhatrang-coast-1600.webp',
        width: 1600,
        height: 900,
        alt: '나트랑 라이프 · 나트랑 밤문화 가이드',
      },
    ],
  },
  other: { 'theme-color': '#0b3d4c' },
  icons: {
    icon: [{ url: '/nhatrang-mark.svg', type: 'image/svg+xml' }],
    shortcut: '/nhatrang-mark.svg',
    apple: '/nhatrang-mark.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <MagazineShell>{children}</MagazineShell>
      </body>
    </html>
  );
}
