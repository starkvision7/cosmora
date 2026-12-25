import type { Metadata } from 'next';
import { Suspense } from 'react';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { LanguageProvider } from '@/components/providers/LanguageProvider';

export const metadata: Metadata = {
  title: 'COSMORA | Vedic Jyotish AI',
  description:
    'AI-powered Vedic Jyotish analysis rooted in Brihat Parashara Hora Shastra. Generate accurate Kundli, Nakshatra, Vimshottari Dasha, and compatibility insights.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-midnight text-white min-h-screen flex flex-col antialiased">
        <LanguageProvider>
          <Suspense
            fallback={
              <div className="h-16 bg-midnight/80 border-b border-border-gold" />
            }
          >
            <Header />
          </Suspense>
          <main className="flex-1 min-h-[calc(100vh-4rem)]">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
